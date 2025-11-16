import mongoose from "mongoose";
import {config} from "dotenv";

//Env
config();

//Connect with DB
async function DBCONNECTION() {
    try{
        const connection = await mongoose.connect(process.env.MONGODB_ATLAS_URL);
        if(connection){
        console.log("DB CONNECTED SUCCESSFULLY...!");
        }
    }
    catch(error){
        console.error("DATABASE CONNECTION FAILED:",error.message);
    }
}

export default DBCONNECTION;