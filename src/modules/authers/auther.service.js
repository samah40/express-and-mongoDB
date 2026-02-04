import autherModel from "../../DB/models/authers.model.js"

export const addAuther=async(req,res,next)=>{
const auther=await autherModel.insertOne(req.body);
res.status(201).json({msg:"auther created successfully", auther})

}