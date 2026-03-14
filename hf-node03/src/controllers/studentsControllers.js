import STUDENTS from "../data/students.json" with {type:"json"}


export const getstudentById= (req,res)=>{
    const id = req.params.id;
    const student = STUDENTS.find(n=>n.id=== id)
    if(!student){
        res.status(404).json({msg:`aucun id ne correspond a ${id}`})
    }
    res.status(200).json({msg:'sucess', data: student})
}