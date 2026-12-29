import { readFileSync, readdirSync } from 'node:fs';

const { partners } = JSON.parse(readFileSync('src/lib/partners.json', 'utf8'));
const logos = new Set(
  readdirSync('public/partners', { withFileTypes: true })
    .filter(entry => entry.isFile())
    .map(entry => entry.name),
);
const ids = new Set();

for (const { id, name, logo } of partners) {
  if (ids.has(id)) {
    console.error(`Повторяется ID партнёра ${id} (${name})`);
    process.exitCode = 1;
  }
  ids.add(id);

  if (!logos.has(logo)) {
    console.error(`Не найден логотип для ${name} (ID ${id}): ${logo ?? 'файл не указан'}`);
    process.exitCode = 1;
  }
}
