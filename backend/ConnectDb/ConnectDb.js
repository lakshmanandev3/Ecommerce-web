const mongoose= require("mongoose")

function ConnectDb(){

   mongoose.connect("mongodb://localhost:27017/Ecommerce").then((conn)=>{
    console.log(`mongodb connection on ${conn.connection.host}`);
    
   })

}

module.exports=ConnectDb