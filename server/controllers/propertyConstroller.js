const message = require("../helper/message")
const Propertymodel=require("../models/propertModel")
const  generateUniqueImageName  = require('../helper/helper');


const get=async (req,res)=>{
try{
  const data=  await Propertymodel.find()
const imgUrl = "https://propertyss.onrender.com/img/property/front_image/";
  res.send({
    imgUrl,
    data,
    msg:"sucess",
    flag:0
  })
}catch (error){
console.log(error)
res.send(message.error)
}
}

const create = async (req, res) => {
  const data = req.body;

  try {
    // image check
    if (!req.files || !req.files.front_image) {
      return res.send({
        message: "Front image required",
        flag: 1,
      });
    }

    // image get
    const front_image = req.files.front_image;

    // unique image name
    const imgName = generateUniqueImageName(
      front_image.name
    );

    // upload image
    await front_image.mv(
      `./public/img/property/front_image/${imgName}`
    );

    // create property
    const Property = await Propertymodel.create({
      name: data.name,
      price: data.price,
      location: data.location,
      state: data.state,
      front_image: imgName,
      description: data.description,
      agent: data.agent,
      city: data.city,
      type: data.type,
      owner: data.owner,
      propertyType: data.propertyType,
      area: data.area,
      bad: data.bad,
      bath: data.bath,
    });

    await Property.save();

    res.send(message.create);

  } catch (error) {
    console.log(error.message);

    res.send(message.error);
  }
};

const delet =async (req,res)=>{
try{
const id=req.params.id

await Propertymodel.findByIdAndDelete(id)
res.send(message.Data_delete)

}catch(error){
    console.log(error.message)

    res.send(message.error)

}
}

const update=async (req,res)=>{
    const id=req.params.id
    console.log(id)
    const data=req.body
    try{
const property= await Propertymodel.findById(id)
console.log(property)
if(!property){
    return res.send(message.NotData)
}



    property.name = data.name;
    property.price = data.price;
    property.location = data.location;
    property.type = data.type;
    property.state = data.state;
    property.city = data.city;
    property.propertyType = data.propertyType;
    property.agent = data.agent;
    property.owner = data.owner;
    property.area = data.area;
    property.front_image = data.front_image;
    property.other_image = data.other_image;
    property.description = data.description;
    property.status = data.status;
    property.is_top = data.is_top;
    


 await property.save()
 res.send(message.Data_update)
    }catch(error){
console.log(error.message)
res.send(message.error)
    }
}


const status=async (req,res)=>{
    const id=req.params.id
    const flag=req.body.flag
    const objKey={}
    try{
const data= await Propertymodel.findById(id)
if(!data){
    return res.send(message.NotData)
}
if(flag == 1){
    objKey.is_top=!data.is_top
}
else{
    objKey.status=!data.status
}
await Propertymodel.findByIdAndUpdate(
    {_id:id},
    objKey
    
)
res.send(message.status_update)

    }catch (error){
console.log(error.message)
res.send(message.error)
    }
}

module.exports={create,delet,update,status,get}