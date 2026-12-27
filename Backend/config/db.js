import mongo from "mongoose";
import dotenv from "dotenv"

dotenv.config();

const connectDB = async () =>{
    try{
        await mongo.connect(process.env.MONGODB_URL);
        console.log("Yes! MongoDb Connected Successfully");
    }catch(error){
        console.log("MongoDb Connection error", error.message);
    process.exit(1)
    }
};
export default connectDB;