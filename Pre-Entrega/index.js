const fetch = (...args)=> import(`node-fetch`).then(({ default: fetch })=> fetch(...args));

const args = process.argv.slice(2);

const [method, resource, ...params] = args;

const BASE_URL = "https://fakestoreapi.com/";

async function main() {
    try{
        switch (method){
            case "GET":
                await handleGet(resource, params);
                break;
            case "POST":
                await handlePost(resource, params);
                break;
            case "DELETE":
                await handleDelete(resource,params);
                break;

            default:
                console.log("Metodo no reconocido. Usa GET,POST o DELETE");
        }
    }catch (error){
        console.error("Error : " , error.message);

    }
}


async function handleGet(resource, params){
    if(!resource.startsWith("products")) {
        console.log("Solo se puede consultar `products`");
        return;
    }
    const endpoint = params.length ? `${resource}/${params[0]}` : resource;
    const response = await fetch(`${BASE_URL}${endpoint}`);
    const data = await response.json();

    console.log("Resultado GET: ", data);
}

async function handlePost(resource, params) {
    if (resource !== "products") {
        console.log("Solo se puede crear en `products`");
        return;
    }
    const [title, price, category] = params;
    if(!title || !price || !category){
        console.log("Debes ingresar : POST products <title> <price> <category>");
        return;
    }
    const response = await fetch(`${BASE_URL}${resource}`,{
        method: "POST",
        body: JSON.stringify({
            title,
            price: Number(price),
            category
        }),
        headers: {"Content-Type": "application/json"}
    });
    const data = await response.json();
    console.log("Producto creado : ", data);
}

async function handleDelete(resource, params){
    if(!resource.startsWith("products")){
        console.log("Solo se puede eliminar en `products`");
        return;
    }
    const productId = params[0];
    if(!productId) {
        console.log("Debes ingresar : DELETE products/<productId>");
        return;
    }
    const response = await fetch(`${BASE_URL}${resource}/${productId}`,{
        method: "DELETE"
    });
    const data = await response.json();

    console.log("Producto eliminado : ", data);
}

main();