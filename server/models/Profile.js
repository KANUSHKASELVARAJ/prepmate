const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema(
{
    name:{
        type:String,
        required:true
    },

    email:{
        type:String,
        required:true,
        unique:true
    },

    college:{
        type:String,
        default:""
    },

    degree:{
        type:String,
        default:""
    },

    batch:{
        type:String,
        default:""
    },

    dsaProblems:{
        type:Number,
        default:0
    },

    projects:{
        type:Number,
        default:0
    },

    internships:{
        type:Number,
        default:0
    },

    contests:{
        type:Number,
        default:0
    },

    avatar:{
        type:String,
        default:""
    }

},
{
    timestamps:true
});

module.exports=mongoose.model("Profile",profileSchema);