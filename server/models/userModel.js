// const mongoose = require('mongoose')

// const UserSchema = new mongoose.Schema({
//     name:{
//         type:String,
//         required:true
//     },
//     type:{
//         type:String,
        
//         enum:["Agent", "Client", "Property Owner","Admin"]
//     },
//     email:{
//         type:String,
//         required:true,
//         unique:true

//     },
//     password:{
//         type:String,
//         required:true
//     },
//     status:{
//         type:Boolean,
//         default:true
//     },

//  verify:{
//         type:Boolean,
//         default:false
//     },

//     verifycode:{
//         type:Number,
//     },

//     image:{
//         type:String,
//         default:""
    
//     },
//     state:{
//         type:String,
//         default:""
//     },
    
//     location:{
//         type:String,
//     default:""
// },

//     is_top:{
//         type:Boolean,
//         default:false
//     },
//     gender:{
//         type:String,
//         enum:["Male","Female","Other"]
//     },
//     number:{
//         type:String,
//         unique:true,
//         sparse:true
//     },
//     profession:{
//         type:String,
//     },
//     exprince:{
//         type:String,
//     },
//     dob:{
//         type:Date,
        
//     },
//     address:{
//         type:String,
//         default:""
        
//     },
//     id_proof:{
//         type:String,
//         unique:true,
//         default:""
//     },
//      id_proofType:{
//         type:String,
    
//     },
    

// },
// {
//     timestamps:true
// }
// );

// const Usermodel= mongoose.model("user",UserSchema)
// module.exports =Usermodel


const mongoose = require("mongoose");

const UserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      enum: ["Agent", "Client", "Property Owner", "Admin"],
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
    },

    status: {
      type: Boolean,
      default: true,
    },

    verify: {
      type: Boolean,
      default: false,
    },

    verifycode: {
      type: String,
      default: null,
    },

    image: {
      type: String,
      default: "/images/default-user.png",
    },

    state: {
      type: String,
      default: "",
    },

    location: {
      type: String,
      default: "",
    },

    is_top: {
      type: Boolean,
      default: false,
    },

    gender: {
      type: String,
      enum: ["Male", "Female", "Other"],
      default: "Other",
    },

    // Optional Fields
    number: {
      type: String,
      unique:true,
      sparse:true
    },

    profession: {
      type: String,
      default: "",
    },

    exprince: {
      type: String,
      default: "",
    },

    dob: {
      type: Date,
      default: null,
    },

    address: {
      type: String,
      default: "",
    },

    id_proof: {
      type: String,
    unique:true
    },

    id_proofType: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

// Create unique indexes only when value exists
UserSchema.index(
  { number: 1 },
  {
    unique: true,
    sparse: true,
  }
);

UserSchema.index(
  { id_proof: 1 },
  {
    unique: true,
    sparse: true,
  }
);

module.exports = mongoose.model("user", UserSchema);