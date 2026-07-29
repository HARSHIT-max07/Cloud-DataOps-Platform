import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

const data = [
  { day: "Mon", executions: 18 },
  { day: "Tue", executions: 26 },
  { day: "Wed", executions: 22 },
  { day: "Thu", executions: 35 },
  { day: "Fri", executions: 30 },
  { day: "Sat", executions: 42 },
  { day: "Sun", executions: 38 },
];

function AnalyticsChart() {
  return (
    <div className="rounded-2xl border border-gray-800 bg-[#111827] p-6">
      <h2 className="mb-6 text-xl font-semibold text-white">
        Pipeline Executions
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <XAxis dataKey="day" stroke="#9CA3AF" />
          <YAxis stroke="#9CA3AF" />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="executions"
            stroke="#3B82F6"
            strokeWidth={3}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}

export default AnalyticsChart;