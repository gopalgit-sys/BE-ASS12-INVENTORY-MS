import { model, Schema } from "mongoose";

//User Scheme
const ItemScheme = Schema({
    name:{
        type: String,
        require: true,
    },
    quantity:{
        type: Number,
        require: true,
    },
    price:{
        type: Number,
        require: true,
    }
});

//User collection model
const ItemModel = model("items",ItemScheme);

export default ItemModel;