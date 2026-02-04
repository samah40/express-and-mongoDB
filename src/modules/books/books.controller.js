import { Router } from "express";
import { addBook, addManyBooks, arrayofgenres, beforeyear, createIndex, excludeGenres, filterproject, filterSort, findbook, getAllBooks, getGenres, updateBook, yearInt } from "./books.service.js";

const bookRouter=Router()
bookRouter.post("/addBook",addBook)
bookRouter.post("/addManyBooks",addManyBooks)
bookRouter.patch("/updateBook/:id",updateBook)
bookRouter.post("/index",createIndex)
bookRouter.get("/findbook",findbook)
bookRouter.get("/year",getAllBooks)
bookRouter.get("/Genres",getGenres)
bookRouter.get("/year-integer",yearInt)
bookRouter.get("/exclude-Genres",excludeGenres)
bookRouter.get("/before-year",beforeyear)
bookRouter.get("/aggregate1",filterSort)
bookRouter.get("/aggregate2",filterproject)
bookRouter.get("/aggregate3",arrayofgenres)

export default bookRouter