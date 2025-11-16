import { Router } from "express";
import Item from "../models/Items.js";

// User router
const ItemRouter = Router();

//User endpoints    
//Post Items
ItemRouter.post("/",async(req,res)=>{
    try{
        const {name, quantity, price} = req.body;

        const item = new Item({name, quantity, price});

        await item.save();
        res.status(201).json(item)
        
    }catch(error){
        res.status(400).json({message: error.message});
    }
});

//Get All Items
ItemRouter.get("/",async (req, res)=>{
    try{
        const items = await Item.find();
        res.json(items)
    }
    catch(error){
        res.status(500).json({message: error.message});
    }
});

export default ItemRouter;