const Chat = require("../Schema/chatSchema");

// Send Message
exports.sendMessage = async (req, res) => {
  try {
    const { receiverId, message } = req.body;
    const senderId = req.user.customerId; // from JWT token
    const chat = new Chat({ senderId, receiverId, message });
    await chat.save();
    res.json(chat);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
};

// Get Messages between 2 users
exports.getMessages = async (req, res) => {
  const { receiverId } = req.params;
  const senderId = req.user.customerId;

  const chats = await Chat.find({
    $or: [
      { senderId, receiverId },
      { senderId: receiverId, receiverId: senderId },
    ],
  }).sort({ createdAt: 1 });

  res.json(chats);
};

// Get all chat users for logged in customer
exports.getChatUsers = async (req, res) => {
  const customerId = req.user.customerId;

  const chats = await Chat.find({
    $or: [{ senderId: customerId }, { receiverId: customerId }],
  });

  const users = [...new Set(chats.map(c => 
    c.senderId === customerId ? c.receiverId : c.senderId
  ))];
  
  res.json(users);
};
