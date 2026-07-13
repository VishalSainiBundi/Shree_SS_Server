const {create,delet, update, status, get}=require("../controllers/propertyConstroller")
const express=require("express")

const propertyRoute= express.Router()

propertyRoute.post("/create",create)

propertyRoute.get("/getproperty",get)

propertyRoute.delete("/delete/:id",delet)

propertyRoute.patch("/update/:id",update)

propertyRoute.patch("/status/:id",status)



module.exports=propertyRoute