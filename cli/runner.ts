import chalk from 'chalk';
import inquirer from 'inquirer';
import * as fs from 'fs';
import * as path from 'path';
import { spawn, ChildProcess } from 'child_process';
import kill from 'tree-kill';
import ora from 'ora';
import { Lesson } from './lessons';

export async function runLesson(lesson: Lesson): Promise<void> {
  console.clear();
  console.log(chalk.cyan.bold(`\n═══════════════════════════════════════════════════════`));
  console.log(chalk.cyan.bold(`  CWE-${lesson.cwe}: ${lesson.title}`));
  console.log(chalk.cyan.bold(`═══════════════════════════════════════════════════════\n`));
  console.log(chalk.gray(`  Category: ${lesson.category} | Difficulty: ${lesson.difficulty}`));
  console.log(chalk.gray(`  Reference: https://cwe.mitre.org/data/definitions/${lesson.cwe}.html\n`));

  // Display lesson content
  const lessonMd = path.join(lesson.dir, 'LESSON.md');
  if (fs.existsSync(lessonMd)) {
    const content = fs.readFileSync(lessonMd, 'utf-8');
    console.log(chalk.white(content));
    console.log('');
  }

  // Lesson action menu
  let running = true;
  let serverProcess: ChildProcess | null = null;

  while (running) {
    const choices: Array<{ name: string; value: string }> = [];

    if (lesson.type === 'web') {
      if (!serverProcess) {
        choices.push({ name: '🚀  Start Vulnerable Server', value: 'start' });
      } else {
        choices.push({ name: '🛑  Stop Server', value: 'stop' });
      }
      choices.push({ name: '💣  Run Exploit', value: 'exploit' });
      choices.push({ name: '🔧  Show Fix', value: 'fix' });
    } else if (lesson.type === 'memory') {
      choices.push({ name: '🔨  Compile & Run Vulnerable Program', value: 'compile' });
      choices.push({ name: '💣  Run Exploit', value: 'exploit' });
      choices.push({ name: '🔧  Show Fix', value: 'fix' });
    } else {
      if (!serverProcess) {
        choices.push({ name: '🚀  Start Vulnerable App', value: 'start' });
      } else {
        choices.push({ name: '🛑  Stop App', value: 'stop' });
      }
      choices.push({ name: '💣  Run Exploit', value: 'exploit' });
      choices.push({ name: '🔧  Show Fix', value: 'fix' });
    }

    choices.push({ name: '📖  Re-read Lesson', value: 'read' });
    choices.push({ name: '← Back to Menu', value: 'back' });

    const { action } = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: 'What would you like to do?',
        choices,
      },
    ]);

    switch (action) {
      case 'start':
        serverProcess = await startServer(lesson);
        break;
      case 'stop':
        await stopServer(serverProcess);
        serverProcess = null;
        break;
      case 'compile':
        await compileAndRun(lesson);
        break;
      case 'exploit':
        await runExploit(lesson);
        break;
      case 'fix':
        await showFix(lesson);
        break;
      case 'read':
        if (fs.existsSync(lessonMd)) {
          console.log('\n' + fs.readFileSync(lessonMd, 'utf-8') + '\n');
        }
        break;
      case 'back':
        if (serverProcess) {
          await stopServer(serverProcess);
        }
        running = false;
        break;
    }
  }
}

async function startServer(lesson: Lesson): Promise<ChildProcess | null> {
  // Look for compiled JS first (dist/), then source TS
  const distDir = lesson.dir.replace(/\/src\//, '/dist/src/');
  const serverFileCompiled = path.join(distDir, 'server.js');
  const serverFileTs = path.join(lesson.dir, 'server.ts');
  const file = fs.existsSync(serverFileCompiled) ? serverFileCompiled : serverFileTs;

  if (!fs.existsSync(file)) {
    console.log(chalk.red('\n  ❌ No server file found for this lesson.\n'));
    return null;
  }

  const spinner = ora('Starting vulnerable server...').start();
  const args = file.endsWith('.ts') ? ['-r', 'ts-node/register', file] : [file];
  const proc = spawn('node', args, {
    cwd: lesson.dir,
    env: { ...process.env, PORT: '0' },
    stdio: ['pipe', 'pipe', 'pipe'],
  });

  return new Promise((resolve) => {
    let started = false;
    proc.stdout?.on('data', (data: Buffer) => {
      const output = data.toString();
      if (!started && output.includes('listening')) {
        started = true;
        spinner.succeed(chalk.green(`Server started! ${output.trim()}`));
        resolve(proc);
      }
    });
    proc.stderr?.on('data', (data: Buffer) => {
      if (!started) {
        spinner.fail(chalk.red(`Server error: ${data.toString().trim()}`));
        resolve(null);
      }
    });
    setTimeout(() => {
      if (!started) {
        started = true;
        spinner.succeed(chalk.yellow('Server started (no confirmation received)'));
        resolve(proc);
      }
    }, 3000);
  });
}

async function stopServer(proc: ChildProcess | null): Promise<void> {
  if (proc && proc.pid) {
    kill(proc.pid, 'SIGTERM');
    console.log(chalk.yellow('\n  🛑 Server stopped.\n'));
  }
}

async function compileAndRun(lesson: Lesson): Promise<void> {
  const outBin = path.join(lesson.dir, 'vulnerable');
  const vuln = path.join(lesson.dir, 'vulnerable.c');

  if (!fs.existsSync(vuln)) {
    console.log(chalk.red('\n  ❌ No vulnerable.c found for this lesson.\n'));
    return;
  }

  // Check if pre-compiled binary exists (Docker build pre-compiles)
  if (!fs.existsSync(outBin)) {
    const spinner = ora('Compiling vulnerable program...').start();
    const compile = spawn('gcc', [
      '-o', outBin,
      '-fno-stack-protector',
      '-fno-builtin',
      '-no-pie',
      '-g', '-O0',
      vuln,
    ], { cwd: lesson.dir });

    await new Promise<void>((resolve) => {
      compile.on('close', (code) => {
        if (code === 0) {
          spinner.succeed('Compiled (protections disabled for demo)');
        } else {
          spinner.fail('Compilation failed — memory lessons require Linux (use Docker)');
        }
        resolve();
      });
      compile.stderr?.on('data', () => {});
    });

    if (!fs.existsSync(outBin)) return;
  } else {
    console.log(chalk.green('\n  ✓ Using pre-compiled binary (Docker build)\n'));
  }

  // Run it
  console.log(chalk.gray('  Running vulnerable program...\n'));
  const run = spawn(outBin, [], { cwd: lesson.dir, stdio: 'inherit', timeout: 5000 });
  await new Promise<void>((resolve) => {
    run.on('close', (code, signal) => {
      if (signal === 'SIGSEGV') {
        console.log(chalk.red('\n  💥 Segmentation fault! (This demonstrates the vulnerability)\n'));
      } else if (code !== 0) {
        console.log(chalk.yellow(`\n  Program exited with code ${code}\n`));
      }
      resolve();
    });
    run.on('error', () => resolve());
  });
}

async function runExploit(lesson: Lesson): Promise<void> {
  // Look for compiled JS first (dist/), then source TS
  const distDir = lesson.dir.replace(/\/src\//, '/dist/src/');
  const exploitFileCompiled = path.join(distDir, 'exploit.js');
  const exploitFileTs = path.join(lesson.dir, 'exploit.ts');
  const file = fs.existsSync(exploitFileCompiled) ? exploitFileCompiled : exploitFileTs;

  if (!fs.existsSync(file)) {
    console.log(chalk.red('\n  ❌ No exploit file found for this lesson.\n'));
    return;
  }

  console.log(chalk.red.bold('\n  ⚡ Running exploit...\n'));
  const args = file.endsWith('.ts') ? ['-r', 'ts-node/register', file] : [file];
  const proc = spawn('node', args, {
    cwd: lesson.dir,
    stdio: 'inherit',
    timeout: 15000,
  });

  await new Promise<void>((resolve) => {
    proc.on('close', () => {
      console.log('');
      resolve();
    });
    proc.on('error', (err: Error) => {
      console.log(chalk.red(`  Error: ${err.message}`));
      resolve();
    });
  });
}

async function showFix(lesson: Lesson): Promise<void> {
  const fixDir = path.join(lesson.dir, 'fix');
  if (!fs.existsSync(fixDir)) {
    console.log(chalk.red('\n  ❌ No fix directory found for this lesson.\n'));
    return;
  }

  console.log(chalk.green.bold('\n  🔧 REMEDIATION\n'));

  const files = fs.readdirSync(fixDir);
  for (const file of files) {
    const fixedContent = fs.readFileSync(path.join(fixDir, file), 'utf-8');
    console.log(chalk.green(`  ─── ${file} (fixed version) ───`));
    console.log(chalk.white(fixedContent));
    console.log('');
  }

  const solutionPath = path.join(lesson.dir, 'SOLUTION.md');
  if (fs.existsSync(solutionPath)) {
    console.log(chalk.green('  ─── Explanation ───'));
    console.log(fs.readFileSync(solutionPath, 'utf-8'));
    console.log('');
  }
}
