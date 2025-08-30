const UserSchema=require('../Schema/UserSchema');
const jwt = require("jsonwebtoken");



const register=async (req,res)=>{
    try{
        const {name,email,password}=req.body;
        const user=new UserSchema({name,email,password});

        await user.save();
        const token = jwt.sign(
            {id: user._id, customerId: user.customerId, email: user.email },
            process.env.JWT_SECRET,
            { expiresIn: "24h" }
        );
        res.status(202).json({
            message:"User Registered Successfully",
            data:user,
            token:token
        })
    }catch(err){
        res.status(500).json({message:"Server Error",error:err.message});
    }
}


const login=(req,res)=>{
    const {email,password}=req.body;

    if(email==undefined || password==undefined || email==null || password==null){
        res.status(400).json({
            message:"Email and Password are required"
        })
    }else{
        UserSchema.findOne({email:email,password:password},(error,data)=>{
            if(error){
                res.status(404).json({
                    message:"User Not Found"
                })
            }else{
                if(data==null || data==undefined || data.length==0){
                    res.status(404).json({
                        message:"User Not Found"
                    })
                }else{
                     const token = jwt.sign({id: user._id, customerId: user.customerId, email: user.email }, process.env.JWT_SECRET, { expiresIn: "24h" });
                    res.status(200).json({
                        message:"Login Successful",
                        data:data,
                        token:token
                    })
                }
            }
        })
    }
}

const listuser=(req,res)=>{
    UserSchema.find((error,data)=>{
        if(error){
            res.status(500).json({
                message:"Server Error",
                error:error.message
            })
        }else{
            if(data==null || data==undefined || data.length==0){
                res.status(404).json({
                    message:"No Users Found"
                })
            }else{
                res.status(200).json({
                    message:"Users Found",
                    data:data
                })
            }
        }
    })
}
module.exports={
    register,
    login,
    listuser
}