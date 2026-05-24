import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
} from "recharts";

function UserActivityChart({ data }) {

  return (
    <div className="bg-white p-5 rounded-2xl shadow-md">

      <h2 className="text-xl font-bold mb-5">
        User Activity
      </h2>

      <ResponsiveContainer width="100%" height={300}>

        <BarChart data={data}>

          <CartesianGrid strokeDasharray="3 3" />

          <XAxis dataKey="name" />

          <YAxis />

          <Tooltip />

          <Bar dataKey="messages" />

        </BarChart>

      </ResponsiveContainer>

    </div>
  );
}

export default UserActivityChart;