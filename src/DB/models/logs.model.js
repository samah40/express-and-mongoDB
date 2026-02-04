import { db } from "../connectionDB.js";

const logsModel= db.createCollection("logs",{capped:true,size:1048576})
export default logsModel