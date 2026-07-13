const mongoose = require('mongoose')

const PropertySchema = new mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    state:{
        type:String,
        required:true
    },
    city:{
        type:String,
        required:true
    },
    
    
    type:{
        type:String,
        // required:true,
    
    },

    propertyType :{
        type:String,
        // required:true,
    
    },

    location:{
        type:String,
        required:true
    },
    price:{
        type:String,
        required:true
    },
    agent:{
        type:String,
    },
    area:{
        type:Number,
    },
    owner:{
        type:String,
        required:true
    },
    status:{
        type:Boolean,
        default:true
    },

    is_top:{
        type:Boolean,
        default:false
    },

    other_image:{
        type:[String],
        default:[]
        

    },
    front_image:{
        type:String,
        

    },
    description:{
        type:String,
        
    
    },
    bad:{
        type:Number,
        
    
    },bath:{
        type:Number,
        
    
    },
    

},
{
timestamps:true
}
);

const Propertymodel= mongoose.model("property",PropertySchema)
module.exports =Propertymodel