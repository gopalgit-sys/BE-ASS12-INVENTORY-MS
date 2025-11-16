import express from "express";
import {config} from "dotenv";

//file imports
import DBCONNECTION from "./src/config/db.config.js";
import ItemRouter from "./src/routes/ItemRouter.js";
import Logger from "./src/middlewares/Logger.js";

//App setup
const app = express();

//Env
config();

//Middelewares
app.use(express.json());
app.use(Logger);

//Api endpoints
app.get("/",(req,res)=> res.send("Inventory App is Running!"));
app.get("/healthy",(req,res)=>res.send({status: "Server is Healthy"}));

//Api routes
app.use("/items",ItemRouter);

//PORT NO
const PORTNO=process.env.PORTNO || 3000;


//DB CONNECTION
DBCONNECTION();

//Server running
app.listen(PORTNO, ()=>{
    console.log(`Server running on PORT ${PORTNO}`);
});

