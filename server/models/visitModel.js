const mongoose= require('mongoose')
const { type } = require('os')

const visitSchema= new mongoose.Schema(
    {
        name:{
            type:String,
            required:true,

        },
         email:{
           type: String,
      required: true,
      unique: true,
      trim: true,
            
        },

owner_email:{
 type: String,
      required: true,
      unique: true,
      trim: true,
            
},

agent_email:{
     type: String,
      required: true,
      unique: true,
      trim: true,
            
},

        visitDate:{
            type:Date,
            required:true
        },

        bookingId:{
            type:String,
            unique:true,
            sparse:true
        },

        agentName:{
            type:String,
            default:""
        },

        propertyType:{
            type:String,
            default:""
        },
        state: {
      type: String,
      default: "",
    },

    city:{
        type:String,
        default:""
    },

    location: {
      type: String,
      default: "",
    },
    contact:{
        type:String,
        unique:true,
        sparse:true
    },
    createdAt: {
    type: Date,
    default: Date.now,
    expires: 120, // 24 घंटे (सेकंड में)
  },

    }
)

const VistModel= mongoose.model("visit",visitSchema)
module.exports= VistModel