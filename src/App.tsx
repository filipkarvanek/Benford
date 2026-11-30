import { useState } from 'react';
import { countFirstDigits, benfordExpected } from './benford';
import { parseCsv, getColumnNumbers } from './csv';
import BenfordChart from './BenfordChart';

function App() {
  const [text, setText] = useState("");
  const [selectedColumn, setSelectedColumn] = useState(0);

  const table = parseCsv(text);
  const column = Math.min(selectedColumn, Math.max(table.headers.length - 1, 0));
  const numbers = getColumnNumbers(table, column);
  const counts = countFirstDigits(numbers);
  const total = counts.reduce((sum, c) => sum + c, 0);
  const expected = benfordExpected();

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    const content = await file.text();
    setText(content);
    setSelectedColumn(0);

    e.target.value = "";
  }

  return (
    <>
      <h1>Benfordův zákon</h1>

      <input type="file" accept=".csv,.txt" onChange={handleFile} />

      <p>nebo vlož CSV:</p>
      <textarea
        rows={8}
        placeholder="Vlož CSV (hlavička je volitelná)"
        value={text}
        onChange={(e) => {
          setText(e.target.value);
          setSelectedColumn(0);
        }}
      />

      {table.headers.length > 1 && (
        <div>
          <label>
            Sloupec:{" "}
            <select
              value={column}
              onChange={(e) => setSelectedColumn(Number(e.target.value))}
            >
              {table.headers.map((header, i) => (
                <option key={i} value={i}>
                  {header}
                </option>
              ))}
            </select>
          </label>
        </div>
      )}

      <p>Zpracováno čísel: {total}</p>
      <BenfordChart counts={counts} expected={expected} />

      <table>
        <thead>
          <tr>
            <th>Číslice</th>
            <th>Počet</th>
            <th>Skutečně</th>
            <th>Benford</th>
          </tr>
        </thead>
        <tbody>
          {counts.map((count, i) => (
            <tr key={i}>
              <td>{i + 1}</td>
              <td>{count}</td>
              <td>{total > 0 ? ((count / total) * 100).toFixed(1) : 0} %</td>
              <td>{(expected[i] * 100).toFixed(1)} %</td>
            </tr>
          ))}
        </tbody>
      </table>
    </>
  );
}

export default App;