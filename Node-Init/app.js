import http from 'http'
import {URL} from 'url'
const baseUrl='http://localhost'
const port=9000;
const users =[
    {id:1,userName:"alice",email:"alice@.com"},
    {id:2,userName:"ala",email:"ala@.com"},
    {id:3,userName:"ali",email:"ali@.com"}
]


const urlString = 'https://www.example.com/path/to/resource?query=string#fragment';

// const parseUrl= url.parse(urlString, true)

const server=http.createServer((req,res)=>{
    const monUrl=req.url
    const parseUrl= new URL(monUrl,baseUrl)
    
    console.log(parseUrl);
    // console.log(req.method);
    // console.log(req.url);

    res.setHeader('content-type','application/json');//def le type de contenu 
    res.statusCode=200;// def le status code
    if(req.url==='/'){
        res.end('Bienvenu dans ma home page')
    }
     if(req.url==='/users') {
        res.end(JSON.stringify(users))
    }
    const url=req.url.split('/')
    const id= url[url.length-1]
    if(id){
        res.end(JSON.stringify(users.find(user=>user.id===Number(id))))
    }
    
})
