import { db } from "../../DB/connectionDB.js";

const booksModel=db.collection('books',{validator:{$jsonSchema:{
  bsonType:"object",
  required:["title"],
  properties:{
title:{    bsonType:"string"}
  }
}}})
export default booksModel
