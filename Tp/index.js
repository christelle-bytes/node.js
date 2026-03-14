import http from "http"

const products = [
    { id: 1, name: "iPhone", category: "tech" },
    { id: 2, name: "Shoes", category: "fashion" },
    { id: 3, name: "Laptop", category: "tech" },
    { id: 4, name: "T-shirt", category: "fashion" }
];

function sendJSON(res, status, data) {
    res.writeHead(status, { "Content-Type": "application/json" });
    res.end(JSON.stringify(data));
}

const port = 8000

http.createServer((req, res) => {

    const baseUrl = `http://${req.headers.host}`;
    const myUrl = new URL(req.url, baseUrl);
    const url = req.url;
    const pathname = myUrl.pathname;
    const method= req.method
    const segments = pathname.split('/').filter(Boolean);
    const segmentsLenght = segments.length;
    const queryParamsLength=myUrl.searchParams.size

    console.log(method)

    // if(url === "/"){
    //     sendJSON(res, 200, {"message": "API is running"})
    // }

    // if(url === "/products"){
    //     sendJSON(res, 200, products)
    // }

    if (method === "GET") {

        if (pathname === "/") {
            sendJSON(res, 200, { "message": "API is running" })
        }

        if (pathname === "/products" && myUrl.searchParams.has("category") && queryParamsLength===1) {
            const category=myUrl.searchParams.get("category").toLocaleLowerCase()
            const getProducts=products.filter(product=>product.category===category)

            if(getProducts){
                sendJSON(res, 200, getProducts)
            }else{
                sendJSON(res, 200, {"message": "Not found!!!!!!!!!"})

            }
        }
        if(pathname=== "/products" && !queryParamsLength){
            sendJSON(res, 200, getProducts)
        }

        if (segmentsLenght == 2 && segments[0] === "products" && segments[1]) {
            const id = parseInt(segments[1]);

            if (id) {
                const product = products.find(p => p.id == id);
                if (product) sendJSON(res, 200, product)
                else sendJSON(res, 404, { "message": `Aucun produit trouvé pour l'id = ${id}` })
            } else {
                sendJSON(res, 400, { "message": `URL erronée. Merci de recommencer.` })
            }
        }
        sendJSON(res, 404, { "message": "Not found !!!!!!!!!!!!" })
    } else {
        sendJSON(res, 404, { "message": "server démarré sur le port " })
    }

})
    .listen(port, () => console.log(`Serveur démarré sur le port ${port}`));

// server.listen(8080, () => console.log("Serveur démarré sur le port 8080"));

