'use strict';

const fs = require('fs');
const path = require('path');

const SRC_DIR = path.join(__dirname, '..', 'src');

function getAllLessons() {
  const lessons = [];
  const categories = fs.readdirSync(SRC_DIR).filter((f) =>
    fs.statSync(path.join(SRC_DIR, f)).isDirectory()
  );

  for (const category of categories) {
    const catPath = path.join(SRC_DIR, category);
    const lessonDirs = fs.readdirSync(catPath).filter((f) =>
      fs.statSync(path.join(catPath, f)).isDirectory()
    );

    for (const dir of lessonDirs) {
      const metaPath = path.join(catPath, dir, 'lesson.json');
      if (fs.existsSync(metaPath)) {
        const meta = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));
        lessons.push({
          ...meta,
          id: `${category}/${dir}`,
          dir: path.join(catPath, dir),
          category,
        });
      }
    }
  }

  return lessons.sort((a, b) => a.cwe - b.cwe);
}

function getLessonsByCategory(category) {
  return getAllLessons().filter((l) => l.category === category);
}

module.exports = { getAllLessons, getLessonsByCategory };
