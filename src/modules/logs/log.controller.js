import { Router } from "express";
import { addLogs, joinlogsandbooks } from "./log.service.js";

const logsRouter=Router()
logsRouter.post("/addLog",addLogs)
logsRouter.get("/aggregate4",joinlogsandbooks)
export default logsRouter