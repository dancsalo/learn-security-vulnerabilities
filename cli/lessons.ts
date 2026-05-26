import * as fs from 'fs';
import * as path from 'path';

export interface LessonMeta {
  cwe: number;
  title: string;
  type: string;
  difficulty: string;
  description: string;
}

export interface Lesson extends LessonMeta {
  id: string;
  dir: string;
  category: string;
}

// Resolve src dir - always use the root src/ directory (has lesson.json, LESSON.md, etc.)
// From dist/cli/ → ../../src, from cli/ → ../src
function findSrcDir(): string {
  // Check for lesson.json presence to find the REAL src dir (not dist/src)
  const candidates = [
    path.join(__dirname, '..', 'src'),       // from cli/ (dev)
    path.join(__dirname, '..', '..', 'src'), // from dist/cli/ (compiled)
  ];
  for (const candidate of candidates) {
    const testPath = path.join(candidate, 'web', 'xss', 'lesson.json');
    if (fs.existsSync(testPath)) return candidate;
  }
  return candidates[0]; // fallback
}

const SRC_DIR = findSrcDir();

export function getAllLessons(): Lesson[] {
  const lessons: Lesson[] = [];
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
        const meta: LessonMeta = JSON.parse(fs.readFileSync(metaPath, 'utf-8'));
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

export function getLessonsByCategory(category: string): Lesson[] {
  return getAllLessons().filter((l) => l.category === category);
}
