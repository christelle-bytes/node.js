import { Router } from "express";
const router= Router()
export default router;

router.get("/getAll", (req, res )=>{
    res.status(200).json({msg:"sucess",datas:STUDENTS})
    
    
})