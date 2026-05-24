import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function MessagesLineChart({ data }) {

  return (
    <div className="bg-white p-5 rounded-2xl shadow-md">

      <h2 className="text-xl font-bold mb-5">
        Messages Over Time
      </h2>

      <ResponsiveContainer width="100%" height={300}>

        <LineChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="date" />

          <YAxis />

          <Tooltip />

          <Line
            type="monotone"
            dataKey="messages"
          />

        </LineChart>

      </ResponsiveContainer>

    </div>
  );
}

export default MessagesLineChart;