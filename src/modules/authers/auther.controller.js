import { Router } from "express";
import { addAuther } from "./auther.service.js";

const autherRouter=Router()

autherRouter.post("/addAuther",addAuther)
export default autherRouter