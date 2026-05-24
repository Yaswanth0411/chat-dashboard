import {
  PieChart,
  Pie,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

function MessagePieChart({ data }) {

  return (
    <div className="bg-white p-5 rounded-2xl shadow-md">

      <h2 className="text-xl font-bold mb-5">
        Messages by User
      </h2>

      <ResponsiveContainer width="100%" height={300}>

        <PieChart>

          <Pie
            data={data}
            dataKey="messages"
            nameKey="name"
            outerRadius={100}
            label
          />

          <Tooltip />

          <Legend />

        </PieChart>

      </ResponsiveContainer>

    </div>
  );
}

export default MessagePieChart;