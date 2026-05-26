'use strict';

const chalk = require('chalk');
const boxen = require('boxen');
const inquirer = require('inquirer');
const path = require('path');
const { runLesson } = require('./runner');
const { getAllLessons, getLessonsByCategory } = require('./lessons');

const BANNER = `
██╗   ██╗██╗   ██╗██╗     ███╗   ██╗      ██╗      █████╗ ██████╗
██║   ██║██║   ██║██║     ████╗  ██║      ██║     ██╔══██╗██╔══██╗
██║   ██║██║   ██║██║     ██╔██╗ ██║█████╗██║     ███████║██████╔╝
╚██╗ ██╔╝██║   ██║██║     ██║╚██╗██║╚════╝██║     ██╔══██║██╔══██╗
 ╚████╔╝ ╚██████╔╝███████╗██║ ╚████║      ███████╗██║  ██║██████╔╝
  ╚═══╝   ╚═════╝ ╚══════╝╚═╝  ╚═══╝      ╚══════╝╚═╝  ╚═╝╚═════╝
`;

const CATEGORIES = {
  web: { name: 'Web Application Vulnerabilities', icon: '🌐' },
  memory: { name: 'Memory Safety Vulnerabilities', icon: '🧠' },
  'access-control': { name: 'Access Control Vulnerabilities', icon: '🔐' },
  'input-validation': { name: 'Input Validation & Resource Mgmt', icon: '📥' },
};

async function main() {
  console.clear();
  console.log(chalk.cyan(BANNER));
  console.log(
    boxen(
      chalk.white.bold('CWE Top 25 Most Dangerous Software Weaknesses (2025)') +
        '\n' +
        chalk.gray('Interactive Security Vulnerability Lab') +
        '\n\n' +
        chalk.yellow('⚠️  FOR EDUCATIONAL USE ONLY — Never deploy vulnerable code'),
      { padding: 1, borderColor: 'cyan', borderStyle: 'round' }
    )
  );
  console.log('');

  await mainMenu();
}

async function mainMenu() {
  while (true) {
    const { action } = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: 'What would you like to do?',
        choices: [
          { name: '📚  Browse by Category', value: 'category' },
          { name: '📋  List All Lessons', value: 'all' },
          { name: '❌  Exit', value: 'exit' },
        ],
      },
    ]);

    if (action === 'exit') {
      console.log(chalk.green('\n👋 Stay secure! Goodbye.\n'));
      process.exit(0);
    }

    if (action === 'category') {
      await categoryMenu();
    } else if (action === 'all') {
      await allLessonsMenu();
    }
  }
}

async function categoryMenu() {
  const { category } = await inquirer.prompt([
    {
      type: 'list',
      name: 'category',
      message: 'Select a category:',
      choices: [
        ...Object.entries(CATEGORIES).map(([key, val]) => ({
          name: `${val.icon}  ${val.name}`,
          value: key,
        })),
        new inquirer.Separator(),
        { name: '← Back', value: 'back' },
      ],
    },
  ]);

  if (category === 'back') return;

  const lessons = getLessonsByCategory(category);
  if (lessons.length === 0) {
    console.log(chalk.yellow('\n  No lessons found in this category yet.\n'));
    return;
  }

  await lessonSelectMenu(lessons);
}

async function allLessonsMenu() {
  const lessons = getAllLessons();
  await lessonSelectMenu(lessons);
}

async function lessonSelectMenu(lessons) {
  const { lessonId } = await inquirer.prompt([
    {
      type: 'list',
      name: 'lessonId',
      message: 'Select a lesson:',
      choices: [
        ...lessons.map((l) => ({
          name: `${difficultyBadge(l.difficulty)}  CWE-${l.cwe} | ${l.title}`,
          value: l.id,
        })),
        new inquirer.Separator(),
        { name: '← Back', value: 'back' },
      ],
      pageSize: 20,
    },
  ]);

  if (lessonId === 'back') return;

  const lesson = lessons.find((l) => l.id === lessonId);
  await runLesson(lesson);
}

function difficultyBadge(level) {
  const badges = {
    beginner: chalk.green('[BEG]'),
    intermediate: chalk.yellow('[INT]'),
    advanced: chalk.red('[ADV]'),
  };
  return badges[level] || chalk.gray('[---]');
}

module.exports = { main };
