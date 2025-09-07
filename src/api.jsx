import axios from "axios"



    const API=axios.create({
        baseURL:"http://localhost:4300"
    })

export const getProducts=()=>API.get("/products");
export const addProductsnow=(newproduct) =>API.post("/addproducts",newproduct);


export default API;