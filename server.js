//create express app
import exp, { response } from 'express'
import {connect} from 'mongoose'
import { userApp } from './APIs/userAPI.js'
import { productApp } from './APIs/productAPI.js'
import cookieParser from 'cookie-parser'
const app = exp()

app.use(exp.json());
//forward req to userApp if path starts with /user-api
app.use(cookieParser())
app.use('/user-api',userApp);
app.use('/product-api',productApp)
//connect to DB server
async function connectDB(){
  try{
  await connect("mongodb://localhost:27017/myDB")
  console.log("DB connection success")

  //start server
  app.listen(3000,()=>{
  console.log("server on port 3000..")
})

}catch(err){
  console.log("err in DB connection : ",err)
}
}
connectDB();

//error handling middleware
app.use((err,req,res,next)=>{
  console.log(err.code)

  if(err.name==="ValidationError"){
    return res.status(400).json({message:"error occured ",error:err.message})
  }
  if(err.name==="CastError"){
    return res.status(400).json({message:"error occured ",error:err.message})
  }

  //send server side error 
  res.status(500).json({message:"error occurred",error:"server side error"})


})

//error =>{name,message,callstack}