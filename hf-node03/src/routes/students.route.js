import { Router } from "express";
const router= Router()


router.get("/getAll", (req, res )=>{
    res.status(200).json({msg:"sucess",datas:STUDENTS})
    
})

router.get("/:id",getstudentById )

// router.get("/",(req,res)=>{
   
// })


export default router;