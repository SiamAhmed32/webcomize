import "server-only";

/**
 * Spreadsheets run a cell that starts with = + - or @ as a formula, and visitors
 * write these cells. A leading apostrophe makes the program treat it as text.
 */
function cell(value: string) {
  const safe = /^\s*[=+\-@＝＋－＠]|^[\t\r\n]/.test(value) ? `'${value}` : value;
  return `"${safe.replace(/"/g, '""')}"`;
}

/** The mark at the start tells Excel the file is UTF-8, so Bangla text reads correctly. */
export const toCsv = (rows: string[][]) => `\uFEFF${rows.map((row) => row.map(cell).join(",")).join("\r\n")}\r\n`;
