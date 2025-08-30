const express = require("express");
const router = express.Router();
const { sendMessage, getMessages, getChatUsers } = require("../Contoller/ChatController");
const auth = require("../middleware/auth");
const multer=require('multer');

const upload=multer();

router.post("/send", auth,upload.single("") ,sendMessage);
router.get("/messages/:receiverId", auth, getMessages);
router.get("/users/me", auth, getChatUsers);

module.exports = router;
