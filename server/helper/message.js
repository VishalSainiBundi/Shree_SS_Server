const { model } = require("mongoose")


const message={
    error:{
    msg:"Somthing went wrong on the server",
    flag:1
},
 password:{
    msg:"both password must match",
    flag:1
},
register:{
    msg:"User register sucessfully",
    flag:0
},
login:{
    msg:"User login sucessfully",
    flag:0
},
user:{
    msg:"User not exist",
    flag:1
},
loginPassword:{
    msg:"password not match",
    flag:1
},
getData:{
    msg:"All members",
    flag:0
},
current_password:{
    msg:"Current password not match",
    flag:1
},
newPassword:{
    msg:"Current and new password match",
    flag:1
},
changePassword:{
    msg:"Change password sucessfully",
    flag:0
},
delete:{
    msg:"Delete User sucessfully",
    flag:0
},NotData:{
    msg:"Data not exist",
    flag:1
},
create:{
    msg:"Property add sucessfully",
    flag:0
},
Data_delete:{
    msg:"Data delete sucessfully",
    flag:0
},
Data_update:{
    msg:"Data update sucessfully",
    flag:0
},
status_update:{
    msg:"Status update sucessfully",
    flag:0
},

add_address:{
    msg:"Add address sucessfully",
    flag:0
},


}

module.exports = message