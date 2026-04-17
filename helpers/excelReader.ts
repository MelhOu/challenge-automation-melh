import * as XLSX from 'xlsx';
import * as path from 'path';

export interface PokemonRow {
  id: number;
  name: string;
}

export const readTestData = (): PokemonRow[] => {
  const workbook = XLSX.readFile(path.resolve(__dirname, '../data/Datos-pruebas.xlsx'));
  const sheet = workbook.Sheets[workbook.SheetNames[0]];
  const rows = XLSX.utils.sheet_to_json<[number, string]>(sheet, { header: 1 });
  rows.shift();
  return rows.map(([id, name]) => ({ id, name }));
};
