// import { error } from 'node:console';
import http from 'node:http'
const port=3000

const server= http.createServer((req,res)=>{

    const {method , url}=req;


    // route GET/
    if(method=== "GET" && url=== "/"){
        res.statusCode=200;
        res.setHeader("content-type", "text/plain; charset=utf-8")
      return  res.end(("bienvenue sur l'API(HTTP natif) "))
    }
    

    //route GET/health
    if(method=== "GET" && url==="/health"){
        res.statusCode=200; 
        res.setHeader("content-type", "application/json; charset=utf-8")
      return  res.end(JSON.stringify({"status":"ok"}))   
    }

    if(method=== "POST" && url==="/echo"){
        let body ="";

        req.on("data" ,(chunk)=>{
            // console.log(chunk);
            body+=chunk.toString("utf-8")
            
        })
        req.on("end", ()=>{
            console.log("end");
            
            try {
                const data= JSON.parse(body || " {} ")
                res.statusCode=200;
                res.setHeader
                ("content-type", "application/json; charset=utf-8");
                return res.end(JSON.stringify({received:data}))

            } catch (error) {
                res.statusCode= 400;
                res.setHeader("content-type", "application/json; charset =utf-8")
              return res.end(JSON.stringify  ({error:"JSON invalide"}) )
                
            }
        })

        console.log("fin");
        return
    }

    //route 404
    res.statusCode=404,
    res.setHeader("content-type", "application/json; charset=utf-8")
  return  res.end(JSON.stringify({error:"not found"}))
})





server.listen(port,()=>{
    console.log(`serveur HTTP démarré: http://localhost: ${port}`);
    
})