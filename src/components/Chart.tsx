import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

type Props = {
  data: { year: number; value: number }[];
};

export default function Chart({ data }: Props) {
  return (
    <ResponsiveContainer width="100%" height={350}>
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" opacity={0.2} />

        <XAxis
          dataKey="year"
          tick={{ fontSize: 12 }}
        />

        <YAxis
          domain={[0, "auto"]}
          tickFormatter={(value) => `฿${value.toLocaleString()}`}
          tick={{ fontSize: 12 }}
        />

        <Tooltip
          formatter={(value: number) => `฿${value.toLocaleString()}`}
        />

        <Line
          type="monotone"
          dataKey="value"
          stroke="#7c3aed"
          strokeWidth={3}
          dot={false}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}