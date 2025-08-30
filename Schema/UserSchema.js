const mongoose=require('mongoose');
const Schema=mongoose.Schema;

const UserSchema=new Schema({
    customerId:{
        type:Number,
        unique:true,
        index:true
    },
    name:{
        type:String,
        required:true   
    },
    email:{
        type:String,
        required:true,
        unique:true
    },
    password:{
        type:String,
        required:true,
    }
})

UserSchema.pre("save", async function (next) {
    if (this.isNew && !this.customerId) {
        try {
            const lastUser = await mongoose.model("User", UserSchema).findOne().sort({ customerId: -1 });
            this.customerId = lastUser ? lastUser.customerId + 1 : 1000; // starts from 1000
        } catch (err) {
            return next(err);
        }
    }
    next();
});


module.exports=mongoose.model("User",UserSchema)