#!/usr/bin/env node
/**
 * Gera, de forma determinística, a base de conhecimento do LIA:
 *   - docs/ai/knowledge-index.json  (índice estruturado para RAG)
 *   - ALL_DOCUMENTS_EXPORT.txt      (corpus concatenado, legível)
 *
 * Uso:
 *   node scripts/build-knowledge-index.mjs
 *   node scripts/build-knowledge-index.mjs --check   # falha se desatualizado
 */
import { existsSync, mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const root = process.cwd();
const checkOnly = process.argv.includes('--check');

if (!existsSync(join(root, 'docs')) || !existsSync(join(root, 'README.md'))) {
  console.error('Execute este script na raiz do repositório LIA.');
  process.exit(1);
}

const IGNORED = new Set(['.git', 'node_modules', 'dist', 'build', 'coverage', 'generated']);
const INDEX_PATH = join(root, 'docs', 'ai', 'knowledge-index.json');
const EXPORT_PATH = join(root, 'ALL_DOCUMENTS_EXPORT.txt');

function walk(directory, files = []) {
  for (const entry of readdirSync(directory, { withFileTypes: true })) {
    if (IGNORED.has(entry.name)) continue;

    const absolute = join(directory, entry.name);

    if (entry.isDirectory()) {
      walk(absolute, files);
    } else if (entry.name.endsWith('.md') && !entry.name.startsWith('.')) {
      files.push(absolute);
    }
  }

  return files;
}

function slugify(value) {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function parseScalar(line) {
  const value = line.trim().replace(/^['"]|['"]$/g, '');

  if (value.startsWith('[') && value.endsWith(']')) {
    return value
      .slice(1, -1)
      .split(',')
      .map((item) => item.trim().replace(/^['"]|['"]$/g, ''))
      .filter(Boolean);
  }

  return value;
}

function parseDocument(raw, path) {
  let body = raw.replace(/^\uFEFF/, '');
  const frontmatter = {};

  if (body.startsWith('---\n')) {
    const end = body.indexOf('\n---', 4);

    if (end !== -1) {
      const header = body.slice(4, end);

      for (const line of header.split('\n')) {
        const match = line.match(/^([A-Za-z][\w-]*):\s*(.*)$/);

        if (match) frontmatter[match[1]] = parseScalar(match[2]);
      }

      body = body.slice(end + 4).replace(/^\n+/, '');
    }
  }

  const lines = body.split('\n');
  const firstHeading = lines.findIndex((line) => /^#\s+/.test(line));
  const title = frontmatter.title || (firstHeading >= 0 ? lines[firstHeading].replace(/^#\s+/, '').trim() : path);
  const description =
    frontmatter.description ||
    lines
      .slice(firstHeading >= 0 ? firstHeading + 1 : 0)
      .find((line) => line.trim() && !line.startsWith('#') && !line.startsWith('!'))
      ?.trim() ||
    '';

  const sections = [];
  let current = null;

  for (const line of lines) {
    const heading = line.match(/^(#{2,4})\s+(.+)$/);

    if (heading) {
      current = {
        id: '',
        level: heading[1].length,
        heading: heading[2].trim(),
        excerpt: '',
      };
      sections.push(current);
      continue;
    }

    if (current && !current.excerpt) {
      const text = line.trim();

      if (text && !text.startsWith('#') && !text.startsWith('|') && !text.startsWith('```') && text.length > 12) {
        current.excerpt = text.slice(0, 280);
      }
    }
  }

  const id = slugify(path.replace(/\.md$/, ''));

  return {
    id,
    path,
    title,
    description,
    area: frontmatter.area || null,
    tags: Array.isArray(frontmatter.tags) ? frontmatter.tags : [],
    usedBy: frontmatter['used-by'] || frontmatter['used_by'] || [],
    priority: frontmatter.priority || null,
    lastReviewed: frontmatter['last-reviewed'] || frontmatter['last_reviewed'] || null,
    status: detectStatus(body),
    sections: sections.map((section) => ({
      ...section,
      id: `${id}#${slugify(section.heading)}`,
    })),
  };
}

function detectStatus(body) {
  const status = body.match(/(?:^|\n)[🟢🟡🔴*\s]*(?:\*\*)?Status(?:\*\*)?[:\s]*(?:\n+)?([^\n]{0,160})/i)?.[1];

  if (status) {
    const value = status.trim();

    if (/implemented|done|aceita|conclu/i.test(value)) return 'implemented';
    if (/planned|propost|planejad/i.test(value)) return 'planned';
    if (/superseded|substitu/i.test(value)) return 'superseded';
  }

  // Apenas marcadores explícitos no início de linha (ex.: ADRs substituídas).
  // Menções explicativas dentro de texto não devem classificar o documento.
  if (/^\s*[^A-Za-zÀ-ÿ]{0,24}(?:Superseded by|Substituída por)\b/im.test(body)) {
    return 'superseded';
  }
  return 'reference';
}

const files = walk(root).sort();
const documents = files.map((absolute) => {
  const path = relative(root, absolute).split(sep).join('/');
  return parseDocument(readFileSync(absolute, 'utf8'), path);
});

const sections = documents.flatMap((document) =>
  document.sections.map((section) => ({
    id: section.id,
    documentId: document.id,
    path: document.path,
    heading: section.heading,
    level: section.level,
    excerpt: section.excerpt,
  })),
);

const index = {
  schemaVersion: 1,
  repository: 'luis-botelho/liahona',
  generatedBy: 'scripts/build-knowledge-index.mjs',
  description: 'Índice determinístico de documentos para busca e RAG. Sempre cite path + heading.',
  documents,
  sections,
  stats: {
    documents: documents.length,
    sections: sections.length,
    implemented: documents.filter((document) => document.status === 'implemented').length,
    planned: documents.filter((document) => document.status === 'planned').length,
  },
};

const indexContent = `${JSON.stringify(index, null, 2)}\n`;
const exportContent = [
  '=== LIAHONA DOCUMENTS EXPORT ===',
  'Generated from repository: luis-botelho/liahona',
  `Total text documents: ${documents.length}`,
  '',
  ...documents.flatMap((document) => [
    `===== FILE: ${document.path} =====`,
    '',
    readFileSync(join(root, document.path), 'utf8').trim(),
    '',
    '',
  ]),
].join('\n');

if (checkOnly) {
  const problems = [];

  if (!existsSync(INDEX_PATH) || readFileSync(INDEX_PATH, 'utf8') !== indexContent) {
    problems.push('docs/ai/knowledge-index.json está desatualizado');
  }

  if (!existsSync(EXPORT_PATH) || readFileSync(EXPORT_PATH, 'utf8') !== exportContent) {
    problems.push('ALL_DOCUMENTS_EXPORT.txt está desatualizado');
  }

  if (problems.length > 0) {
    console.error(problems.join('\n'));
    console.error('Rode: node scripts/build-knowledge-index.mjs');
    process.exit(1);
  }

  console.log(`Knowledge index atualizado (${documents.length} documentos, ${sections.length} seções).`);
  process.exit(0);
}

mkdirSync(join(root, 'docs', 'ai'), { recursive: true });
writeFileSync(INDEX_PATH, indexContent);
writeFileSync(EXPORT_PATH, exportContent);
console.log(`Knowledge index gerado (${documents.length} documentos, ${sections.length} seções).`);
