import {
  ResponsiveContainer,
  ComposedChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Bar,
  Line,
} from 'recharts';

type BenfordChartProps = {
  counts: number[];   
  expected: number[]; 
};

function BenfordChart({ counts, expected }: BenfordChartProps) {
  const total = counts.reduce((sum, c) => sum + c, 0);

  const data = counts.map((count, i) => ({
    digit: i + 1,
    actual: total > 0 ? (count / total) * 100 : 0,
    benford: expected[i] * 100,
  }));

  return (
    <div style={{ width: '100%', height: 400 }}>
      <ResponsiveContainer>
        <ComposedChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="digit" label={{ value: 'První číslice', position: 'insideBottom', offset: -5 }} />
          <YAxis unit=" %" />
          <Tooltip formatter={(value) => `${Number(value).toFixed(1)} %`} />
          <Legend verticalAlign="top" />
          <Bar dataKey="actual" name="Vaše data" fill="#4f81bd" />
          <Line dataKey="benford" name="Benfordův zákon" stroke="#d9534f" strokeWidth={3} />
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}

export default BenfordChart;