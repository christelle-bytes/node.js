import express from "express"
import USERS from "./data/users.json" with {type :'json'}

const app= express();
const port=4000;
app.use(express.json())

const users= [

  { "id": 1, "name": "Alice", "role": "Admin" },

  { "id": 2, "name": "Bob", "role": "Editor" },

  { "id": 3, "name": "Charlie", "role": "User" },

  { "id": 4, "name": "Diana", "role": "Moderator" },

  { "id": 5, "name": "Ethan", "rôle": "Guest" }

]
 

//Middleware JSON (parse automatiquement le body JSON)

// app.get("/", (req,res)=>{
//     res
//     .status(200)
//     .send("Bienvenue sur l'Api (Express)")
// })

// app.get("/health", (req,res)=>{
//     res
//     .status(200)
//     .json ({status: "ok"})
// })
// app.post("/echo", (req,res)=>{
//     res
//     .status(200)
//     .json ({received: req.body})
// })

app.get("/users", (req,res)=>{
    const page= parseInt(req.query.page??  1)
    const limit = parseInt(req.query.limit?? 5)
    if(page<1 || limit<1 ){
        return res.json.status(400).json({error:"mauvaise requette"})
    }

    const start= (page-1)*limit
    const items = USERS.slice(start, start+limit)
    return res.status(200).json({

        page,
        limit, 
        total:USERS.length,
        items
    })
})

app.post("/user", (req,res)=>{
    const use= req.body
    const user= users.find(n=> n.name.toLowerCase() === use.name.toLowerCase())
    if(!user){
      return  res
        .status(404)
        .json ({message: `nous ne disposons d'aucune données en rappport avec M/Mme ${use.name}`})

    }
    res.status(200).json({message: `M/Mme ${user.name} et a pour role: ${user.role}`})
})

app.get("/users/:id", (req, res)=>{
    res.json({params:req.params})
    const id =req.params
        const user= users.find(n=>n.id === parseInt(id))
    if(!user){
        return res.status(404).json({message:`aucune id ne correspond ${id}`})
    }
    res.status(200).json({message: `success`, data: user})
})
app.get("/user/:id/role/:userRole/:userName", (req,res)=>{
    console.log(req.params);
    const {useName, useRole, id}=req.params;
    console.log(useName,useRole, id);
    
    res.json({message:"test"})
    
})

app.use((req,res)=>{
    res.status(404).json({error: "Not found"})
})

app.listen(port, ()=>{
    console.log(`server express démarré : http://lacalhost: ${port}`);
    
})

