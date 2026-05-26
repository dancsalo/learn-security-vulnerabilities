'use strict';

const chalk = require('chalk');
const inquirer = require('inquirer');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');
const kill = require('tree-kill');
const ora = require('ora');

async function runLesson(lesson) {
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
  let serverProcess = null;

  while (running) {
    const choices = [];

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

async function startServer(lesson) {
  const serverFile = path.join(lesson.dir, 'server.js');
  if (!fs.existsSync(serverFile)) {
    console.log(chalk.red('\n  ❌ No server.js found for this lesson.\n'));
    return null;
  }

  const spinner = ora('Starting vulnerable server...').start();
  const proc = spawn('node', [serverFile], {
    cwd: lesson.dir,
    env: { ...process.env, PORT: '0' },
    stdio: ['pipe', 'pipe', 'pipe'],
  });

  return new Promise((resolve) => {
    let started = false;
    proc.stdout.on('data', (data) => {
      const output = data.toString();
      if (!started && output.includes('listening')) {
        started = true;
        spinner.succeed(chalk.green(`Server started! ${output.trim()}`));
        resolve(proc);
      }
      if (started) {
        // Log server output
      }
    });
    proc.stderr.on('data', (data) => {
      if (!started) {
        spinner.fail(chalk.red(`Server error: ${data.toString().trim()}`));
        resolve(null);
      }
    });
    // Timeout fallback
    setTimeout(() => {
      if (!started) {
        started = true;
        spinner.succeed(chalk.yellow('Server started (no confirmation received)'));
        resolve(proc);
      }
    }, 3000);
  });
}

async function stopServer(proc) {
  if (proc && proc.pid) {
    kill(proc.pid, 'SIGTERM');
    console.log(chalk.yellow('\n  🛑 Server stopped.\n'));
  }
}

async function compileAndRun(lesson) {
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

    await new Promise((resolve) => {
      compile.on('close', (code) => {
        if (code === 0) {
          spinner.succeed('Compiled (protections disabled for demo)');
        } else {
          spinner.fail('Compilation failed — memory lessons require Linux (use Docker)');
        }
        resolve();
      });
      compile.stderr.on('data', () => {});
    });

    if (!fs.existsSync(outBin)) return;
  } else {
    console.log(chalk.green('\n  ✓ Using pre-compiled binary (Docker build)\n'));
  }

  // Run it
  console.log(chalk.gray('  Running vulnerable program...\n'));
  const run = spawn(outBin, [], { cwd: lesson.dir, stdio: 'inherit', timeout: 5000 });
  await new Promise((resolve) => {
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

async function runExploit(lesson) {
  const exploitFile = path.join(lesson.dir, 'exploit.js');
  if (!fs.existsSync(exploitFile)) {
    console.log(chalk.red('\n  ❌ No exploit.js found for this lesson.\n'));
    return;
  }

  console.log(chalk.red.bold('\n  ⚡ Running exploit...\n'));
  const proc = spawn('node', [exploitFile], {
    cwd: lesson.dir,
    stdio: 'inherit',
    timeout: 15000,
  });

  await new Promise((resolve) => {
    proc.on('close', () => {
      console.log('');
      resolve();
    });
    proc.on('error', (err) => {
      console.log(chalk.red(`  Error: ${err.message}`));
      resolve();
    });
  });
}

async function showFix(lesson) {
  const fixDir = path.join(lesson.dir, 'fix');
  if (!fs.existsSync(fixDir)) {
    console.log(chalk.red('\n  ❌ No fix directory found for this lesson.\n'));
    return;
  }

  console.log(chalk.green.bold('\n  🔧 REMEDIATION\n'));

  // Show the fixed file
  const files = fs.readdirSync(fixDir);
  for (const file of files) {
    const fixedContent = fs.readFileSync(path.join(fixDir, file), 'utf-8');
    console.log(chalk.green(`  ─── ${file} (fixed version) ───`));
    console.log(chalk.white(fixedContent));
    console.log('');
  }

  // Show solution notes if available
  const solutionPath = path.join(lesson.dir, 'SOLUTION.md');
  if (fs.existsSync(solutionPath)) {
    console.log(chalk.green('  ─── Explanation ───'));
    console.log(fs.readFileSync(solutionPath, 'utf-8'));
    console.log('');
  }
}

module.exports = { runLesson };
