import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "Jan", rank: 1800 },
  { month: "Feb", rank: 1650 },
  { month: "Mar", rank: 1400 },
  { month: "Apr", rank: 1200 },
  { month: "May", rank: 950 },
  { month: "Jun", rank: 720 },
];

function ContestGraph() {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl">

      <h2 className="mb-6 text-2xl font-bold text-white">
        Rank vs Month
      </h2>

      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="month" />

          <YAxis reversed />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="rank"
            stroke="#ec4899"
            strokeWidth={3}
          />

        </LineChart>
      </ResponsiveContainer>

    </div>
  );
}

export default ContestGraph;