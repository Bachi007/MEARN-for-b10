import { useEffect, useState } from "react";
import { getProducts } from "./api";
import Card from "./Card";

function Product(){
   
    var [products,setProducts]=useState([]);
    useEffect(()=>{
        fetchProducts();
    },[])
    const fetchProducts=async()=>{
         const res=await getProducts();
         setProducts(res.data)
    }


   return (<>
    <h1>Product</h1>
    <div className="container">
        <div className="row">
            {
        products.map((p)=>(
            <div className="col-md-4" key={p._id}>
                <Card product={p}></Card>
            </div>
        ))
    }
        </div>
    </div>
    </>)
}
export default Product;