import logsModel from "../../DB/models/logs.model.js"

export const addLogs= async(req,res,next)=>{
    const log = (await logsModel).insertOne(req.body)
    res.status(201).json({msg:"logs added successfully" ,log})
}

  export const joinlogsandbooks=async(req,res,next)=>{
        const joinlogsandbooks= (await logsModel).aggregate([
            // مش عارفه اى المشكله هنا ليه بيحطها ين اقواس وبترجع array فاضية مع ان فى mongsh بترجع document */
 {
    $lookup: {
      from: "books",
      localField: "book_id",
      foreignField: "_id",
      as: "book_details"
    }
  },
  { 
    $unwind: "$book_details" 
  },
  {
    $project: {
      _id: 0,            
      book_id: 0,        
      "book_details._id": 0,     
      "book_details.genres": 0   
    }
  }
  
]).toArray()
        res.status(200).json({msg:`join books abd logs successfully`, joinlogsandbooks})
    }

