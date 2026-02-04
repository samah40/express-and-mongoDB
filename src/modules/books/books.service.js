    import { ObjectId } from "mongodb"
import booksModel from "../../DB/models/books.models.js"

    export const addBook=async(req,res,next)=>{
    const book=await booksModel.insertOne(req.body)
    res.status(201).json({msg:"create book successfully",book})
    }

    export const addManyBooks=async(req,res,next)=>{
        const books=await booksModel.insertMany(req.body)
        res.status(201).json({msg:"create many books successfully",books})
    }
    
    
    export const updateBook=async(req,res,next)=>{
        const book=await booksModel.updateOne({_id:new ObjectId(req.params.id)},{$set:{year:req.body.year}})
        res.status(201).json({msg:"update books successfully",book})
    }
    export const createIndex=async(req,res,next)=>{
        const index=await booksModel.createIndex({title:1})
        res.status(201).json({msg:"create index successfully",index})
    }

    export const findbook=async(req,res,next)=>{
        try {
        const book=await booksModel.findOne({title:req.query.title})
        if(!book)  {
          return  res.status(404).json({msg:"book not found"})  
            
        }
        res.status(200).json({msg:"book founded successfully",book})  
        } catch (error) {
            res.status(500).json({msg:error.message,stack:error.stack})
        }
    }

    export const getAllBooks=async(req,res,next)=>{
        const from=parseInt(req.query.from)
        const to =parseInt(req.query.to)
        const AllBooks=await booksModel.find({year:{$gt:from,$lt:to}}).toArray()
        res.status(200).json({msg:"all books published",AllBooks})
    }  
    export const getGenres =async(req,res,next)=>{
       
        const genres=await booksModel.find({genres:req.query.genres}).toArray()
        res.status(200).json({msg:"genres found successfully",genres})
    }
    export const yearInt=async(req,res,next)=>{
        const years=await booksModel.find({year:{$type:"number"}}).toArray()
         res.status(200).json({msg:"years found successfully",years})
    }
    export const excludeGenres=async(req,res,next)=>{
        const genres=await booksModel.find({genres:{$not:{$in:["Horror","science fiction"]}}}).toArray()
        res.status(200).json({msg:"exclude Genres successfully",genres})
    }

    export const beforeyear=async(req,res,next)=>{
        const beforeyear=await booksModel.deleteMany({year:req.query.year})
        res.status(200).json({msg:`years before ${req.query.year} delete successfully`, beforeyear})
    }
    export const filterSort=async(req,res,next)=>{
        const filterSort=await booksModel.aggregate([{$match:{year:{$gt:2000}}},{$sort:{year:-1}}]).toArray()
        res.status(200).json({msg:`book after 2000 and sort them successfully`, filterSort})
    }
    export const filterproject=async(req,res,next)=>{
        const filterproject=await booksModel.aggregate([
  {$match:{year:{$gt:2000}}},
  {$project:{title:1,auther:1,year:1,_id:0}}
]).toArray()
        res.status(200).json({msg:`book after 2000 and show title,auther and year successfully`, filterproject})
    }
    export const arrayofgenres=async(req,res,next)=>{
        const arrayofgenres=await booksModel.aggregate([
  {$project:{genres:1,title:1,_id:0}},
   {$unwind:"$genres"}
  
]).toArray()
        res.status(200).json({msg:`break an array of genres successfully`, arrayofgenres})
    }
  
    