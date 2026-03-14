import express from 'express'
import routes from './routes/index.js'
const app= express()

app.get("/",(req, res)=>{
    res.status(200).json({message:"bonjour le monde"})
})
    app.use("/api", routes)

app.use((req,res)=>{
    return res.status(404).json({message:"page non trouvée!"})
})
export default app;