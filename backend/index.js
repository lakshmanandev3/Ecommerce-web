const express=require("express")
const app=express()
// require("dotenv").config()
// const PORT=process.env.PORT
const PORT=4000
const jwt=require("jsonwebtoken")
const cors=require("cors")
const { default: mongoose } = require("mongoose")
const path=require("path")
const mongodb=require("./ConnectDb/ConnectDb")
const multer = require("multer")
const fs=require("fs")
const Product = require("./Model/Productmodel")
const { log } = require("console")
const User=require("./Model/UserModel")
const secret="bsy5w8nsd"
const cookieParser = require("cookie-parser");

app.use(express.json())
app.use(cors({
    origin: "http://localhost:3000", 
    credentials: true 
}));
app.use(cookieParser())



app.get('/',(req,res,next)=>{
    res.send("hello viewer")
})

const storage=multer.diskStorage({
    destination:"./upload/images",
    filename:(req,file,cb)=>{
        return cb(null,`${file.fieldname}_${Date.now()}${path.extname(file.originalname)}`)
    }
})


const upload=multer({storage:storage})


app.use('/images',express.static("upload/images"))

app.post('/upload',upload.single('file'),(req,res)=>{
    res.json({
        success:1,
        image_url:`http://localhost:${PORT}/images/${req.file}`
    })
})


app.post("/addproduct",async (req,res,next)=>{
    const {name,category,image,new_price,old_price}=req.body
    try{
    const products= await Product.create({
        name,category,image,new_price,old_price
    })
    res.json({
        success:true,
        products
    })
    console.log(products)
}catch(err){
    console.log(`line 54 error  message=${err.message}`);   
}
})

app.delete("/removeproduct/:id", async (req,res,next)=>{
    try{
     await Product.findByIdAndDelete(req.params.id)
    res.json({
        success:true
    })

    }
    catch(err){
        console.log(`line 69  message=${err.message}`);
    }
})


app.get('/allproduct',async (req,res,next)=>{
    try{
    const products=await Product.find({})
    res.json(
        // success:true,
        products
    )
    }
    
    catch(err){
        console.log(`line no 80  message=${err.message}`);
        
    }
})



app.post("/signup", async(req,res,next)=>{
    const {name,email,password,cart}=req.body;
    try{
    // const login= await User.findOne({
    //    email
    // })
    // if(!login){
    //     res.json("first register")
    // }

    // let cart={}
    // for(let i=0; i<300;i++){
    //     cart[i]=0
    // }

    const register= await User.create({
        name,email,password,cart
    })

    const token= await jwt.sign({register},"secret")
    console.log(token);
    
    res.cookie("token",token).json({id:register._id})
   
    }
    catch(err){
        console.log(`   Register err   ${err.message}`);
        
    }

})


    app.post("/login", async (req,res,next)=>{
        
        const {email,password}=req.body
        
        try{
        const loginuser= await User.findOne({email})
         
        if(loginuser==null){
            res.status(400).json({success:false,msg:"user not fount"})
        }
       
    const passwordcompare=password===loginuser.password;
    if(passwordcompare){
        
        const token= jwt.sign({id:loginuser._id},"secret")
         res.cookie("auth-token",token).json({success:true})
    }
    }catch(err){
        console.log(err.stack);
        res.status(500).json({success:false,message:"internal server error"})
    }
    }) 



app.listen(PORT,()=>{
    console.log(`server running on port ${PORT}`);
    mongodb()
     
});