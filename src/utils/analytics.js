export const getTotalMessages = (chats) => {
  return chats.length;
};

export const getActiveUsers = (chats) => {
  const users = new Set(
    chats.map((chat) => chat.user)
  );

  return users.size;
};

export const getMessagesPerUser = (chats) => {

  const counts = {};

  chats.forEach((chat) => {
    counts[chat.user] =
      (counts[chat.user] || 0) + 1;
  });

  return Object.keys(counts).map((user) => ({
    name: user,
    messages: counts[user],
  }));
};

export const getMessagesOverTime = (chats) => {

  const counts = {};

  chats.forEach((chat) => {
    counts[chat.timestamp] =
      (counts[chat.timestamp] || 0) + 1;
  });

  return Object.keys(counts).map((date) => ({
    date,
    messages: counts[date],
  }));
};

export const getTopUser = (chats) => {

  const counts = {};

  chats.forEach((chat) => {
    counts[chat.user] =
      (counts[chat.user] || 0) + 1;
  });

  let topUser = "";
  let maxMessages = 0;

  for (let user in counts) {
    if (counts[user] > maxMessages) {
      maxMessages = counts[user];
      topUser = user;
    }
  }

  return topUser;
};