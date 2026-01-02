import mongoose  from "mongoose";
 const connectDB=async()=>{
    try{
        await mongoose.connect(process.env.MONGO_URI);
        console.log("Database chal chuka hai ");
    } catch(err){
        console.log("database load nahi hua hai",err);
        process.exit(1);
    }
};

export default connectDB;