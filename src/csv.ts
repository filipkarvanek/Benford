export type CsvTable = {
  headers: string[];
  rows: string[][];
};

function detectDelimiter(firstLine: string): string {
  if (firstLine.includes(";")) return ";";
  if (firstLine.includes("\t")) return "\t";
  return ",";
}

function splitLine(line: string, delimiter: string): string[] {
  const cells: string[] = [];
  let current = "";
  let inQuotes = false;

  for (const char of line) {
    if (char === '"') {
      inQuotes = !inQuotes;
    } else if (char === delimiter && !inQuotes) {
      cells.push(current);
      current = "";
    } else {
      current += char;
    }
  }
  cells.push(current);

  return cells.map((cell) => cell.trim());
}

export function parseNumber(cell: string): number {
  const cleaned = cell
    .replace(/\s/g, "") 
    .replace(",", ".");

  if (cleaned === "") return NaN; 
  return Number(cleaned);
}

export function parseCsv(text: string): CsvTable {
  const lines = text.split(/\r?\n/).filter((line) => line.trim() !== "");
  if (lines.length === 0) return { headers: [], rows: [] };

  const delimiter = detectDelimiter(lines[0]);
  const allRows = lines.map((line) => splitLine(line, delimiter));

  const firstRow = allRows[0];
  const hasHeader = firstRow.every((cell) => Number.isNaN(parseNumber(cell)));

  if (hasHeader) {
    return { headers: firstRow, rows: allRows.slice(1) };
  }

  const headers = firstRow.map((_, i) => `Sloupec ${i + 1}`);
  return { headers, rows: allRows };
}

export function getColumnNumbers(table: CsvTable, columnIndex: number): number[] {
  return table.rows
    .map((row) => parseNumber(row[columnIndex] ?? ""))
    .filter((n) => Number.isFinite(n));
}