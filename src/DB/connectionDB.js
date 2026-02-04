import { MongoClient } from "mongodb";

const url="mongodb://localhost:27017"
const client= new MongoClient(url)
export const db=client.db("collection")


const checkconnectionDB=async()=>{

    try {
        await client.connect()
        console.log("connected successfully to db");
        
    } catch (error) {
        console.log("connected failed to db", error);
        
    }
}

export default checkconnectionDB