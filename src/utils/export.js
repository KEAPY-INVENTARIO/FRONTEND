function download(blob, name) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(url);
}
const esc = (v) => `"${String(v ?? '').replaceAll('"', '""')}"`;
export function csv(rows, name = 'productos-seleccionados') {
  if (!rows.length) return false;
  const cols = Object.keys(rows[0]);
  const lines = [
    cols.map(esc).join(','),
    ...rows.map((r) => cols.map((c) => esc(r[c])).join(',')),
  ];
  download(
    new Blob([String.fromCharCode(0xfeff) + lines.join(String.fromCharCode(13, 10))], {
      type: 'text/csv;charset=utf-8',
    }),
    `${name}.csv`,
  );
  return true;
}
export function word(rows, name = 'productos-seleccionados') {
  if (!rows.length) return false;
  const cols = Object.keys(rows[0]);
  const html = `<meta charset="utf-8"><h1>INVENTARIO-KEAPY</h1><table border="1"><tr>${cols.map((c) => `<th>${c}</th>`).join('')}</tr>${rows.map((r) => `<tr>${cols.map((c) => `<td>${r[c] ?? ''}</td>`).join('')}</tr>`).join('')}</table>`;
  download(new Blob([html], { type: 'application/msword' }), `${name}.doc`);
  return true;
}
export function pdf() {
  window.print();
  return true;
}
