// const Usermodel=require('../models/userModel')
// const message=require('../helper/message')


// const getUser=async (req,res)=>{
//     const user=await Usermodel.find()

//     res.send(
//         {
//             msg:"All members",
//             flag:0,
//             user
//         }
//     )
// }

// const login=async (req,res)=>{
//     const data=req.body
//     console.log(data)
//     try{
// const user=await Usermodel.findOne({email:data.email})
//         if(!user){
//           return  res.send(message.user)
//         }
// const userPassword=user.password===data.password
// if(!userPassword){
// return res.send(message.loginPassword)
// }
//         res.send(message.login)
//         }
    
           

//      catch (error){
// console.log(error.message)
// res.send(message.error)
//     }
// }

// const register = async (req, res) => {

//     const data = req.body

//     try {

//         // PASSWORD MATCH
//         if (data.password !== data.c_password) {

//             return res.send({
//                 flag: 0,
//                 message: "Passwords do not match"
//             })

//         }

//         // EMAIL CHECK
//         const emailCheck = await Usermodel.findOne({
//             email: data.email
//         })

//         if (emailCheck) {

//             return res.send({
//                 flag: 0,
//                 message: "Email already exists"
//             })

//         }

//         // NUMBER CHECK
//         const numberCheck = await Usermodel.findOne({
//             number: data.number
//         })

//         if (numberCheck) {

//             return res.send({
//                 flag: 0,
//                 message: "Number already exists"
//             })

//         }

//         // CREATE USER
//         const user = new Usermodel({

//             name: data.name,
//             state:data.state,
//             location:data.location,
//             id_proofType:data.id_proofType,
//             type: data.type,
//             email: data.email,
//             password: data.password,
//             gender: data.gender,
//             number: data.number,
//             dob: data.dob,
//             address: data.address,
//             id_proof: data.id_proof,
//             image: data.image,
//             profession:data.profession,
//     exprince:data.exprince

//         })

//         // SAVE
//         await user.save()

//         res.send({
//             flag: 0,
//             message: "Registration successful",
//             data: user
//         })

//     } catch (error) {

//         console.log(error.message)

//         res.send({
//             flag: 1,
//             message: error.message
//         })

//     }

// }


// const changePassword=async (req,res)=>{
//     const data=req.body
//     try{
// const user=await Usermodel.findOne({email:data.email})
// if(!user){
//     return res.send(message.user)

// }
// if(user.password===data.current_password){
// if(user.password !== data.new_password){
// if(data.new_password===data.c_password){
//     user.password = data.new_password
//     await user.save()
//     res.send(message.changePassword)
// }
// else{
//     return res.send(message.password)
// }
// }
// else{
//     return res.send(message.newPassword)
// }
// }
// else{
//     return res.send(message.current_password)
// }
//     }catch (error){
// console.log(error.message)
// res.send(message.error)
//     }
// }

// const userdelete=async (req,res)=>{
//     try{
// const data=req.params._id
// console.log(data,"delete")
// const user= await Usermodel.findByIdAndDelete(data)

// res.send(message.delete)

//     }catch (error){
//         console.log(error.message)
//         res.send(message.error)
//     }
// }

// const addAddress=async(req,res)=>{
//     const id=req.params._id
//     try{
// const user=await Usermodel.findById(id)
// if(!user){
//     return res.send(message.user)
// }

// const current_Address=user.address
// const new_address=req.body.new_address
// current_Address.push(new_address)
// user.address=current_Address
// await user.save()
// res.send(message.add_address)

//     }catch (error){
// console.log(error.message)
// res.send(message.error)
//     }

// }

// const updateAddress= async (req,res)=>{
//     const id=req.params._id
// const index=req.body.index

//     try{
// const user= await Usermodel.findById(id)
// const current_Address=user.address[index]
// const new_address=req.body.new_address
// current_Address.push(new_address)
// user.address=current_Address
// await user.save()
// res.send(message.updateAddress)
// console.log(current_Address)
//     }catch (error){
// console.log(error.message)
// res.send(message.error)
//     }
// }

// const deleteAddress=async (req, res)=>{
//     const id=req.params._id
//     const index=req.body.index
//     try{
// const user=await Usermodel.findById(id)

// user.address.splice(index,1)
// await user.save()
// res.send(message.Data_delete)
//     }catch (error){ 
// console.log(error.message)
// res.send(message.error)
//     }
// }

// const status=async(req,res)=>{
// const id=req.params.id
// const flag=req.body.flag
// const objKey={}
// try{
// const user= await Usermodel.findById(id)
// if(!user) {
//     return res.send(message.user)
// }
// if(flag==1){
//     objKey.is_top=!user.is_top
// }
// else{
//     objKey.status=!user.status
// }

// await Usermodel.findByIdAndUpdate(
//     {_id:id},
//     objKey
// )
// res.send(message.status_update)
// }catch (error){
// console.log(error.message)
// res.send(message.error)
// }

// }

// const edituser= async (req,res)=>{

// try{

//     const id= req.params.id

//     const user= await Usermodel.findById(id)
//     if(!user) return res.send(message.user)

//         const data={
//             name: req.body.name,
//             email: req.body.email,
//             number: req.body.number,
//             gender: req.body.gender,
//             dob: req.body.dob, 
//             state: req.body.state, 
//             location: req.body.location, 
//             address: req.body.address, 
//             profession: req.body.profession, 
//             experience: req.body.experience, 
//             id_proof: req.body.id_proof, 
//             id_proofType: req.body.id_proofType, 
//             image: req.body.image, 
//             type: req.body.type,
//         }

//         const edituser= await Usermodel.findByIdAndUpdate(id,
//             data
//         )
//         await edituser.save()
//         res.send(message.Data_update)

// }catch(error){
//     console.log(error.message)
//     res.send(message.error)
// }

// }

// module.exports={login, edituser ,register,getUser,changePassword,userdelete,addAddress,updateAddress,deleteAddress,status}




const Usermodel = require('../models/userModel')
const VistModel = require('../models/visitModel')
const message = require('../helper/message')
const {encryptPassword, decryptPassword} = require("../helper/password")
const { sendVerification, sendWelcomeEmail, sendVisitBookedEmail } = require("../middelwear/Email");



const getUser = async (req, res) => {
    try {
        const user = await Usermodel.find()

        res.send({
            msg: "All members",
            flag: 0,
            user
        })
    } catch (error) {
        console.log(error.message)
        res.send(message.error)
    }
}

const login = async (req, res) => {
    const data = req.body

    try {
        const user = await Usermodel.findOne({ email: data.email })
        if (!user) {
            return res.send(message.user)
        }

const originalPassword = decryptPassword(user.password)
        const userPassword = originalPassword == data.password
        if (!userPassword) {
            return res.send(message.loginPassword)
        }

        res.send(message.login)

    } catch (error) {
        console.log(error.message)
        res.send(message.error)
    }
}


const register = async (req, res) => {

    const data = req.body

    try {

        // PASSWORD MATCH
        if (data.password !== data.c_password) {
            return res.send({
                flag: 0,
                message: "Passwords do not match"
            })
        }

        // EMAIL CHECK
        const emailCheck = await Usermodel.findOne({ email: data.email })
        if (emailCheck) {
            return res.send({
                flag: 0,
                message: "Email already exists"
            })
        }

        // NUMBER CHECK
        if(data.number){
        const numberCheck = await Usermodel.findOne({ number: data.number })
        if (numberCheck) {
            return res.send({
                flag: 0,
                message: "Number already exists"
            })
        }
    }

        const encrypted = encryptPassword(data.password);

        const verifyCode = Math.floor(100000 + Math.random() * 900000).toString();

        function generate10DigitNumber() {
  return Math.floor(1000000000 + Math.random() * 9000000000);
}

const demonumber = generate10DigitNumber();

function generateDemoAadhaar() {
  let aadhaar = "";

  for (let i = 0; i < 12; i++) {
    aadhaar += Math.floor(Math.random() * 10);
  }

  return aadhaar;
}

const demoAadhaar = generateDemoAadhaar();


        // CREATE USER
        const user = new Usermodel({
            name: data.name,
            state: data.state,
            location: data.location,
            id_proofType: data.id_proofType,
            type: data.type,
            email: data.email,
            password: encrypted,
            gender: data.gender,
            number: data.number || `DEMO-${demonumber}`,
            dob: data.dob,
            address: data.address,
            id_proof: data.id_proof || `Demo-${demoAadhaar}` ,
            image: data.image,
            profession: data.profession,
            exprince: data.exprince,
            verifycode:verifyCode
        })

        // SAVE
        await user.save()

       await sendVerification(user.email, verifyCode)
    //    console.log(user.email, verifycode)

        res.send({
            flag: 0,
            message: "Registration successful",
            data: user
        })

    } catch (error) {
        console.log(error.message)
        res.send({
            flag: 1,
            message: error.message
        })
    }
}

// const verify=async(req, res)=>{

//     const {code}=req.body

// try{

//     const user= await Usermodel.findOne({verifycode:code})
//     if(!user) res.send("Otp in vailid")
//         user.verify=true
//     user.verifycode=null

//     await user.save()
//     await sendWelcomeEmail(user.email, user.name)



// }catch (error){
// console.log(error)
// }

// }



// const verify = async (req, res) => {
//   try {
//     const { email, verifyCode } = req.body;

//     if (!email || !verifyCode) {
//       return res.status(400).json({
//         flag: 1,
//         message: "Email and OTP are required.",
//       });
//     }

//     const user = await Usermodel.findOne({
//       email: email.trim().toLowerCase(),
//     });

//     if (!user) {
//       return res.status(404).json({
//         flag: 1,
//         message: "User not found.",
//       });
//     }

//     if (user.verify) {
//       return res.status(400).json({
//         flag: 1,
//         message: "Account is already verified.",
//       });
//     }

//     if (user.verifycode !== verifyCode) {
//       return res.status(400).json({
//         flag: 1,
//         message: "Invalid OTP.",
//       });
//     }

//     user.verify = true;
//     user.verifycode = null;

//     await user.save();

//     await sendWelcomeEmail(user.email, user.name);

//     return res.status(200).json({
//       flag: 0,
//       message: "Email verified successfully.",
//     });
//   } catch (error) {
//     console.error(error);

//     return res.status(500).json({
//       flag: 1,
//       message: "Internal Server Error",
//     });
//   }
// };


const verify = async (req, res) => {
  try {
    const { email, verifyCode } = req.body;

    if (!email || !verifyCode) {
      return res.status(400).json({
        flag: 1,
        message: "Email and OTP are required.",
      });
    }

    const user = await Usermodel.findOne({
      email: email.trim().toLowerCase(),
    });

    if (!user) {
      return res.status(404).json({
        flag: 1,
        message: "User not found.",
      });
    }

    if (user.verify) {
      return res.status(400).json({
        flag: 1,
        message: "Account is already verified.",
      });
    }

    if (String(user.verifycode) !== String(verifyCode)) {
      return res.status(400).json({
        flag: 1,
        message: "Invalid OTP.",
      });
    }

    user.verify = true;
    user.verifycode = null;

    await user.save();

    try {
      await sendWelcomeEmail(user.email, user.name);
    } catch (err) {
      console.log("Welcome email failed:", err.message);
    }

    return res.status(200).json({
      flag: 0,
      message: "Email verified successfully.",
    });

  } catch (error) {
    console.error(error);

    return res.status(500).json({
      flag: 1,
      message: "Internal Server Error",
    });
  }
};


const resendOtp = async (req, res) => {
  try {
    const { email } = req.body;

    if (!email) {
      return res.status(400).json({
        flag: 1,
        message: "Email is required.",
      });
    }

    const user = await Usermodel.findOne({
      email: email.toLowerCase().trim(),
    });

    if (!user) {
      return res.status(404).json({
        flag: 1,
        message: "User not found.",
      });
    }

    if (user.verify) {
      return res.status(400).json({
        flag: 1,
        message: "Account is already verified.",
      });
    }

    // Generate New 6 Digit OTP
    const verifyCode = Math.floor(
      100000 + Math.random() * 900000
    ).toString();

    user.verifycode = verifyCode;

    await user.save();

    // Send Email
    await sendVerification(user.email, verifyCode);

    return res.status(200).json({
      flag: 0,
      message: "New OTP sent successfully.",
    });
  } catch (error) {
    console.log(error);

    return res.status(500).json({
      flag: 1,
      message: "Internal Server Error",
    });
  }
};

const changePassword = async (req, res) => {
    const data = req.body
    try {
        const user = await Usermodel.findOne({ email: data.email })
        if (!user) {
            return res.send(message.user)
        }

        const currentMatches = await bcryptjs.compare(data.current_password, user.password)
        if (!currentMatches) {
            return res.send(message.current_password)
        }

        if (data.new_password !== data.c_password) {
            return res.send(message.password)
        }

        const sameAsOld = await bcryptjs.compare(data.new_password, user.password)
        if (sameAsOld) {
            return res.send(message.newPassword)
        }

        user.password = await bcryptjs.hash(data.new_password, 10)
        await user.save()
        res.send(message.changePassword)

    } catch (error) {
        console.log(error.message)
        res.send(message.error)
    }
}

const userdelete = async (req, res) => {
    try {
        const id = req.params._id
        const user = await Usermodel.findByIdAndDelete(id)

        if (!user) {
            return res.send(message.user)
        }

        res.send(message.delete)

    } catch (error) {
        console.log(error.message)
        res.send(message.error)
    }
}

const addAddress = async (req, res) => {
    const id = req.params._id
    try {
        const user = await Usermodel.findById(id)
        if (!user) {
            return res.send(message.user)
        }

        const currentAddress = user.address || []
        const newAddress = req.body.new_address
        currentAddress.push(newAddress)
        user.address = currentAddress
        await user.save()
        res.send(message.add_address)

    } catch (error) {
        console.log(error.message)
        res.send(message.error)
    }
}

const updateAddress = async (req, res) => {
    const id = req.params._id
    const index = req.body.index

    try {
        const user = await Usermodel.findById(id)
        if (!user) {
            return res.send(message.user)
        }

        const newAddress = req.body.new_address
        user.address[index] = newAddress
        await user.save()
        res.send(message.updateAddress)

    } catch (error) {
        console.log(error.message)
        res.send(message.error)
    }
}

const deleteAddress = async (req, res) => {
    const id = req.params._id
    const index = req.body.index
    try {
        const user = await Usermodel.findById(id)
        if (!user) {
            return res.send(message.user)
        }

        user.address.splice(index, 1)
        await user.save()
        res.send(message.Data_delete)

    } catch (error) {
        console.log(error.message)
        res.send(message.error)
    }
}

const status = async (req, res) => {
    const id = req.params.id
    const flag = req.body.flag
    const objKey = {}
    try {
        const user = await Usermodel.findById(id)
        if (!user) {
            return res.send(message.user)
        }

        if (flag == 1) {
            objKey.is_top = !user.is_top
        } else {
            objKey.status = !user.status
        }

        await Usermodel.findByIdAndUpdate(id, objKey)
        res.send(message.status_update)

    } catch (error) {
        console.log(error.message)
        res.send(message.error)
    }
}

const edituser = async (req, res) => {
    try {
        const id = req.params.id

        const existingUser = await Usermodel.findById(id)
        if (!existingUser) {
            return res.send(message.user)
        }

        const data = {
            name: req.body.name,
            email: req.body.email,
            number: req.body.number,
            gender: req.body.gender,
            dob: req.body.dob,
            state: req.body.state,
            location: req.body.location,
            address: req.body.address,
            profession: req.body.profession,
            experience: req.body.experience,
            id_proof: req.body.id_proof,
            id_proofType: req.body.id_proofType,
            image: req.body.image,
            type: req.body.type,
        }

        await Usermodel.findByIdAndUpdate(id, data)
        res.send(message.Data_update)

    } catch (error) {
        console.log(error.message)
        res.send(message.error)
    }
}

const visit_user = async (req, res) => {
  try {
    const data = req.body;

    const bookVisit = new VistModel({
      name: data.name,
      email: data.email,
      owner_email:data.owner_email,
      agent_email:data.agent_email,
      visitDate: data.visitDate,
      agentName: data.agentName || "",
      propertyType: data.propertyType || "",
      state: data.state || "",
      city: data.city || "",
      location: data.location || "",
    });

    const savedVisit = await bookVisit.save();


    await sendVisitBookedEmail(
      data.email,              // email
      data.name,               // name
      data.propertyName || "", // property name
      data.visitDate,          // visit date
      data.agentName || "",    // agent name
      savedVisit._id  ,
      data. agent_email,
      data.owner_email
             // booking id
    );


    res.status(201).json({
      msg: "Visit booked successfully",
      flag: 0,
      visit: savedVisit,
    });


  } catch (error) {

    console.log(error);

    res.status(500).json({
      msg: "Something went wrong",
      flag: 1,
      error: error.message,
    });

  }
};


module.exports = {visit_user, login, verify, resendOtp, edituser, register, getUser, changePassword, userdelete, addAddress, updateAddress, deleteAddress, status }