import express from 'express'
import checkconnectionDB from './DB/connectionDB.js'
import bookRouter from './modules/books/books.controller.js'
import autherRouter from './modules/authers/auther.controller.js'
import logsRouter from './modules/logs/log.controller.js'
const app = express()
const port = 3000

const bootstrap=()=>{
    app.use(express.json())
    checkconnectionDB()
    app.use("/books",bookRouter)
    app.use("/authers",autherRouter)
    app.use("/logs",logsRouter)
    app.get('/', (req, res) => res.status(200).json({msg:"hello in my app...😍😍"}))
    app.use((req,res,next)=>{
        res.status(404).json({msg:`url ${req.originalUrl} not found`})
    })
    app.listen(port, () => console.log(`Example app listening on port ${port}!`))

}
export default bootstrap