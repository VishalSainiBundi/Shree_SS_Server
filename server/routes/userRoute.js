const express=require("express")

const {status, getUser, login, register,changePassword, userdelete,addAddress,updateAddress,deleteAddress, edituser, verify, resendOtp, visit_user}=require("../controllers/userController");


const UserRouter= express.Router();

UserRouter.post("/login",login)

UserRouter.get("/get",getUser)

UserRouter.post("/register",register)
UserRouter.post("/edituser/:id",edituser)
UserRouter.post("/verify",verify)
UserRouter.post("/resend-otp",resendOtp)
UserRouter.post("/bookvisit",visit_user)

UserRouter.patch("/status/:id",status)


UserRouter.put("/change_password",changePassword)

UserRouter.delete("/delete/:_id",userdelete)

UserRouter.patch("/add_address/:_id",addAddress)

UserRouter.patch("/update_address/:_id",updateAddress)

UserRouter.patch("/delete_address/:_id",deleteAddress)




module.exports=UserRouter