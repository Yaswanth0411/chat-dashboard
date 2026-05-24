import chats from "../data/chats.json";
import DashboardCard from "../components/DashboardCard";

import MessagePieChart from "../components/MessagePieChart";

import MessagesLineChart from "../components/MessagesLineChart";

import UserActivityChart from "../components/UserActivityChart";
import {
  getTotalMessages,
  getActiveUsers,
  getMessagesPerUser,
  getMessagesOverTime,
  getTopUser,
} from "../utils/analytics";

function Dashboard() {

  const totalMessages =
    getTotalMessages(chats);

  const activeUsers =
    getActiveUsers(chats);

  const messagesPerUser =
    getMessagesPerUser(chats);

  const messagesOverTime =
    getMessagesOverTime(chats);

  const topUser =
    getTopUser(chats);

  return (
    <div className="min-h-screen bg-gray-100 p-6">

      <h1 className="text-4xl font-bold mb-8">
        Chat Analytics Dashboard
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">

        <DashboardCard
          title="Total Messages"
          value={totalMessages}
        />

        <DashboardCard
          title="Active Users"
          value={activeUsers}
        />

        <DashboardCard
          title="Top User"
          value={topUser}
        />

      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">

        <MessagePieChart
          data={messagesPerUser}
        />

        <MessagesLineChart
          data={messagesOverTime}
        />

      </div>

      <div className="grid grid-cols-1 gap-6">

        <UserActivityChart
          data={messagesPerUser}
        />

      </div>

    </div>
  );
}

export default Dashboard;