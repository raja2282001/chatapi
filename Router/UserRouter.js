const express=require('express');
const multer=require('multer');
const router=express.Router();
const verifyToken=require('../middleware/auth');

const UserController=require('../Contoller/UserController');

const upload=multer();


router.get('/',verifyToken,UserController.listuser)
router.post("/register",upload.single(""),UserController.register);
router.post("/login",upload.single(""),UserController.login);

module.exports=router;