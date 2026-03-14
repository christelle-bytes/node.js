import fs from 'fs'

const contenu = fs.readFileSync('message.txt', 'utf-8');// ici on stocke le contenu du fichier 

console.log(contenu);// le contenu en question 
console.log("Longueur :", contenu.length);// la taille du contenu

