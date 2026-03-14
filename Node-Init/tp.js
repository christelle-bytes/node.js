import http from 'http'

const products=[
    {id:1, name:"iphone", category:"tech"},
    {id:2, name:"shoes", category:"fashion"},
    {id:3, name:"laptop", category:"tech"},
    {id:4, name:"T-shirt", category:"fashion "},
]

const users = [
  { id: 1, name: "Alice", email: "alice@mail.com" },
  { id: 2, name: "Bob", email: "bob@mail.com" }
]

const port = 8000

const server = http.createServer((req, res) => {
    res.writeHead(200,{'content-type': 'text/html; charset-utf-8'})

    // const myUrl = new URL(req.url, `http://${req.headers.host}`)
    
    // console.log(myUrl)   
    
    res.end("bonjour")
})

server.listen(port, () => {  
    console.log(`Serveur lancé sur ${port}`)

    // const path= myUrl.pathname
    // const myUrl=searchParams
})


