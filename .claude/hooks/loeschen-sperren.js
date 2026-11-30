#!/usr/bin/env node
// Bootcamp-Regel (30.11.2026): Über Claude wird in n8n nichts gelöscht, alles andere ist erlaubt.
// n8n-mcp sperrt die meisten Löschaktionen selbst (DISABLED_TOOLS / DISABLED_TOOL_OPERATIONS in der .mcp.json),
// Zugänge (n8n_manage_credentials) kann es aber nicht einzeln sperren. Dieser PreToolUse-Hook fängt deshalb
// jeden Löschaufruf an n8n-mcp vor der Ausführung ab. Exit 2 = Aufruf blockiert, der Text geht an Claude.
let roh = '';
process.stdin.setEncoding('utf8');
process.stdin.on('data', (d) => { roh += d; });
process.stdin.on('end', () => {
  let e;
  try { e = JSON.parse(roh); } catch (_) { process.exit(0); }
  const name = String((e && e.tool_name) || '');
  if (!name.startsWith('mcp__n8n-mcp__')) process.exit(0);
  const ein = (e && e.tool_input) || {};
  const art = String(ein.action || ein.mode || '').toLowerCase();
  const loeschen = name.includes('delete') ||
    ['delete', 'deletetable', 'deleterows', 'deletecolumn', 'prune'].includes(art);
  if (!loeschen) process.exit(0);
  process.stderr.write('Löschen ist im Bootcamp über Claude gesperrt (Workflows, Zugänge, Ordner, Versionen, ' +
    'Ausführungen, Agents, Tabellen, Zeilen, Spalten). Sag der Person, was weg soll und wo sie es im n8n-Editor ' +
    'selbst löscht, etwa unter Overview, Credentials, Menü mit den drei Punkten, Delete.');
  process.exit(2);
});
