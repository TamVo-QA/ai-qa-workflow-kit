#!/usr/bin/env node
/**
 * Project-agnostic Change Impact Scanner
 *
 * Parses docs/<project>/dependency-matrix.md to resolve directly coupled downstream modules,
 * then scans docs/, outputs/requirement-analysis/, outputs/test-cases/, and xray-id-mapping.md
 * to return deterministic file lists, TC-IDs, and Jira Xray keys matching the changed modules/keywords.
 *
 * Usage:
 *   node .agents/skills/change_impact_analyzer/scripts/scan_impact.js \
 *     --project <project-slug> \
 *     --modules <m1,m2> \
 *     [--keywords <k1,k2>] \
 *     [--json]
 */

const fs = require('fs');
const path = require('path');

function parseArgs(argv) {
  const args = { project: '', modules: [], keywords: [], json: false };
  for (let i = 2; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--project' && argv[i + 1]) args.project = argv[++i];
    else if (a.startsWith('--project=')) args.project = a.slice('--project='.length);
    else if (a === '--modules' && argv[i + 1]) {
      args.modules = argv[++i].split(',').map((s) => s.trim()).filter(Boolean);
    } else if (a.startsWith('--modules=')) {
      args.modules = a.slice('--modules='.length).split(',').map((s) => s.trim()).filter(Boolean);
    } else if (a === '--keywords' && argv[i + 1]) {
      args.keywords = argv[++i].split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
    } else if (a.startsWith('--keywords=')) {
      args.keywords = a.slice('--keywords='.length).split(',').map((s) => s.trim().toLowerCase()).filter(Boolean);
    } else if (a === '--json') {
      args.json = true;
    }
  }
  return args;
}

function walkFiles(dir, ext = '.md') {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkFiles(full, ext));
    else if (!ext || entry.name.endsWith(ext)) results.push(full);
  }
  return results;
}

function normalizeToken(str) {
  return str.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function parseDependencyMatrix(matrixPath) {
  if (!fs.existsSync(matrixPath)) return [];
  const lines = fs.readFileSync(matrixPath, 'utf8').split(/\r?\n/);
  const rows = [];
  for (const line of lines) {
    if (!line.trim().startsWith('|')) continue;
    const cols = line.split('|').slice(1, -1).map((c) => c.trim());
    if (cols.length < 3) continue;
    if (/^[-:\s]+$/.test(cols[0]) || cols[0].toLowerCase().includes('changed module')) continue;
    const cleanModule = cols[0].replace(/\*\*/g, '').trim();
    const codeMatch = cleanModule.match(/^(M\d+)\s*:\s*(.+)$/i);
    rows.push({
      raw: cleanModule,
      code: codeMatch ? codeMatch[1].toUpperCase() : '',
      name: codeMatch ? codeMatch[2].trim() : cleanModule,
      downstreamRaw: cols[1],
      downstreamCodes: Array.from(new Set((cols[1].match(/\bM\d+\b/gi) || []).map((c) => c.toUpperCase()))),
      couplingKeys: cols[2],
    });
  }
  return rows;
}

function loadXrayMapping(mappingPath) {
  const map = new Map();
  if (!fs.existsSync(mappingPath)) return map;
  const lines = fs.readFileSync(mappingPath, 'utf8').split(/\r?\n/);
  const tcRegex = /\b(?:TC|E2E|API)[-_][A-Z0-9]+[-_][A-Z0-9_-]+\b/;
  const jiraRegex = /\b[A-Z]{2,10}-\d+\b/;
  for (const line of lines) {
    if (!line.trim().startsWith('|')) continue;
    const cols = line.split('|').slice(1, -1).map((c) => c.trim().replace(/`/g, ''));
    if (cols.length < 2) continue;
    const tcMatch = cols[0].match(tcRegex);
    const jiraMatch = cols[1].match(jiraRegex);
    if (tcMatch && jiraMatch) {
      map.set(tcMatch[0], jiraMatch[0]);
    }
  }
  return map;
}

function matchModuleRow(row, query) {
  const q = normalizeToken(query);
  if (!q) return false;
  if (row.code && row.code.toLowerCase() === q) return true;
  const rowNorm = normalizeToken(row.name);
  if (rowNorm.includes(q) || q.includes(rowNorm)) return true;
  const qWords = q.split(' ').filter((w) => w.length >= 3);
  return qWords.length > 0 && qWords.every((w) => rowNorm.includes(w));
}

function matchDirName(dirName, targetNames) {
  const d = normalizeToken(dirName);
  for (const t of targetNames) {
    const tn = normalizeToken(t);
    if (!tn) continue;
    if (d === tn || d.includes(tn) || tn.includes(d)) return true;
    const dWords = d.split(' ').filter((w) => w.length >= 3);
    const tWords = tn.split(' ').filter((w) => w.length >= 3);
    if (dWords.some((w) => tWords.includes(w))) return true;
  }
  return false;
}

function scanTestCaseFile(filePath, keywords, xrayMap) {
  const content = fs.readFileSync(filePath, 'utf8');
  const tcRegex = /\b(?:TC|E2E|API)[-_][A-Z0-9]+[-_][A-Z0-9_-]+\b/g;
  const allIds = Array.from(new Set(content.match(tcRegex) || []));

  const matchedCases = [];
  if (keywords.length > 0) {
    const lines = content.split(/\r?\n/);
    const seen = new Set();
    const kwRegexes = keywords.map((kw) => {
      const escaped = kw.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return new RegExp(`\\b${escaped}\\b`, 'i');
    });
    for (let idx = 0; idx < lines.length; idx++) {
      const line = lines[idx];
      if (!kwRegexes.some((rx) => rx.test(line))) continue;
      // Search current line and up to 3 lines above for the nearest TC-ID
      let foundId = null;
      for (let back = 0; back <= 3 && idx - back >= 0; back++) {
        const m = lines[idx - back].match(/\b(?:TC|E2E|API)[-_][A-Z0-9]+[-_][A-Z0-9_-]+\b/);
        if (m) {
          foundId = m[0];
          break;
        }
      }
      if (foundId && !seen.has(foundId)) {
        seen.add(foundId);
        matchedCases.push({
          id: foundId,
          jiraKey: xrayMap.get(foundId) || null,
          line: idx + 1,
          snippet: line.trim().slice(0, 140),
        });
      }
    }
  }

  return {
    file: filePath,
    totalTestCases: allIds.length,
    maxId: allIds.length > 0 ? allIds[allIds.length - 1] : null,
    matchedCases,
  };
}

function main() {
  const args = parseArgs(process.argv);
  if (!args.project || args.modules.length === 0) {
    console.error('Usage: node scan_impact.js --project <project-slug> --modules <m1,m2> [--keywords <k1,k2>] [--json]');
    process.exit(1);
  }

  const root = process.cwd();
  const docsRoot = path.join(root, 'docs', args.project);
  const matrixPath = path.join(docsRoot, 'dependency-matrix.md');
  const raRoot = path.join(root, 'outputs', 'requirement-analysis');
  const tcRoot = path.join(root, 'outputs', 'test-cases');
  const xrayMappingPath = path.join(tcRoot, 'xray-id-mapping.md');

  const matrixRows = parseDependencyMatrix(matrixPath);
  const xrayMap = loadXrayMapping(xrayMappingPath);

  const directRows = [];
  for (const mod of args.modules) {
    for (const row of matrixRows) {
      if (matchModuleRow(row, mod) && !directRows.includes(row)) {
        directRows.push(row);
      }
    }
  }

  const downstreamRows = [];
  const directCodes = new Set(directRows.map((r) => r.code).filter(Boolean));
  for (const dRow of directRows) {
    for (const code of dRow.downstreamCodes) {
      if (directCodes.has(code)) continue;
      const target = matrixRows.find((r) => r.code === code);
      if (target && !downstreamRows.includes(target)) {
        downstreamRows.push(target);
      }
    }
  }

  const allTargetNames = [
    ...args.modules,
    ...directRows.map((r) => r.name),
    ...downstreamRows.map((r) => r.name),
  ];

  // 1. Scan docs/<project>/
  const docFiles = walkFiles(docsRoot, '.md')
    .filter((f) => {
      const rel = path.relative(docsRoot, f);
      if (rel === 'README.md' || rel === 'dependency-matrix.md') return false;
      return matchDirName(rel.split(path.sep)[0], allTargetNames);
    })
    .map((f) => path.relative(root, f));

  // 2. Scan outputs/requirement-analysis/
  const raFiles = fs.existsSync(raRoot)
    ? fs.readdirSync(raRoot, { withFileTypes: true })
        .filter((d) => d.isDirectory() && matchDirName(d.name, allTargetNames))
        .flatMap((d) => walkFiles(path.join(raRoot, d.name), '.md'))
        .map((f) => path.relative(root, f))
    : [];

  // 3. Scan outputs/test-cases/ (module folders + e2e)
  const tcFiles = [];
  if (fs.existsSync(tcRoot)) {
    for (const d of fs.readdirSync(tcRoot, { withFileTypes: true })) {
      if (!d.isDirectory()) continue;
      if (d.name === 'e2e' || matchDirName(d.name, allTargetNames)) {
        for (const f of walkFiles(path.join(tcRoot, d.name), '.md')) {
          const scanned = scanTestCaseFile(f, args.keywords, xrayMap);
          scanned.file = path.relative(root, scanned.file);
          tcFiles.push(scanned);
        }
      }
    }
  }

  const result = {
    project: args.project,
    requestedModules: args.modules,
    keywords: args.keywords,
    dependencyMatrixFound: fs.existsSync(matrixPath),
    directModules: directRows.map((r) => ({ code: r.code, name: r.name, couplingKeys: r.couplingKeys })),
    downstreamModules: downstreamRows.map((r) => ({ code: r.code, name: r.name, couplingKeys: r.couplingKeys })),
    impactedDocs: docFiles,
    impactedRequirementAnalysis: raFiles,
    impactedTestCaseFiles: tcFiles,
  };

  if (args.json) {
    console.log(JSON.stringify(result, null, 2));
    return;
  }

  console.log(`=== Change Impact Scan: ${result.project} ===`);
  console.log(`Requested Modules : ${result.requestedModules.join(', ')}`);
  console.log(`Keywords          : ${result.keywords.length ? result.keywords.join(', ') : '(none)'}`);
  console.log(`Dependency Matrix : ${result.dependencyMatrixFound ? 'Found' : 'Not found'}`);
  console.log('\n[Direct Modules]');
  if (result.directModules.length === 0) console.log('  (No exact match in dependency-matrix.md — matched by directory name)');
  for (const m of result.directModules) {
    console.log(`  - ${m.code ? `${m.code}: ` : ''}${m.name} | Keys: ${m.couplingKeys}`);
  }
  console.log('\n[Downstream Coupled Modules]');
  if (result.downstreamModules.length === 0) console.log('  (None)');
  for (const m of result.downstreamModules) {
    console.log(`  - ${m.code ? `${m.code}: ` : ''}${m.name} | Keys: ${m.couplingKeys}`);
  }
  console.log(`\n[Impacted Docs (${result.impactedDocs.length})]`);
  for (const f of result.impactedDocs) console.log(`  - ${f}`);

  console.log(`\n[Impacted Requirement Analysis (${result.impactedRequirementAnalysis.length})]`);
  for (const f of result.impactedRequirementAnalysis) console.log(`  - ${f}`);

  console.log(`\n[Impacted Test Case Files (${result.impactedTestCaseFiles.length})]`);
  for (const tc of result.impactedTestCaseFiles) {
    const matchInfo = args.keywords.length ? ` | Keyword matches: ${tc.matchedCases.length}` : '';
    console.log(`  - ${tc.file} (Total TCs: ${tc.totalTestCases}, Last ID: ${tc.maxId || 'N/A'}${matchInfo})`);
    for (const mc of tc.matchedCases.slice(0, 15)) {
      const jk = mc.jiraKey ? ` [${mc.jiraKey}]` : '';
      console.log(`      * ${mc.id}${jk} (L${mc.line}): ${mc.snippet}`);
    }
    if (tc.matchedCases.length > 15) {
      console.log(`      ... (+${tc.matchedCases.length - 15} more matches)`);
    }
  }
}

main();
