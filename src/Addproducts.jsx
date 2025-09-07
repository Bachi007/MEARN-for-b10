import { useState } from "react"
import { addProductsnow } from "./api";

function Addproducts(){

    var [productName,setName]=useState("");
    var [productDescription,setDescription]=useState("");
    var [productPrice,setPrice]=useState("");
    var [productCategory,setCategory]=useState("");
    var [productImage,setImage]=useState("");

    const addProduct=async (e)=>{
        e.preventDefault();
        var res= await addProductsnow({
            productName,
            productDescription,
            productPrice,
            productCategory,
            productImage});

        console.log(res.data);
    }

    return(<>
    <div className="row">
        <div className="col-md-4">
            <form action="" onSubmit={addProduct}>
                <div className="form-group">
                    <label htmlFor="" className="form-label">product name</label>
                    <input type="text" name="" id="pname" onChange={(e)=>setName(e.target.value)} value={productName} className="form-control" />
                </div>
                <div className="form-group">
                    <label htmlFor="" className="form-label">Description</label>
                    <input type="text" name="" id="pdesc" onChange={(e)=>setDescription(e.target.value)} value={productDescription} className="form-control" />
                </div>
                <div className="form-group">
                    <label htmlFor="" className="form-label">Price</label>
                    <input type="text" name="" id="pprice" onChange={(e)=>setPrice(e.target.value)} value={productPrice} className="form-control" />
                </div>
                <div className="form-group">
                    <label htmlFor="" className="form-label">Category</label>
                    <input type="text" name="" id="pcat" onChange={(e)=>setCategory(e.target.value)} value={productCategory} className="form-control" />
                </div>
                <div className="form-group">
                    <label htmlFor="" className="form-label">Image</label>
                    <input type="text" name="" id="pimage" onChange={(e)=>setImage(e.target.value)} value={productImage} className="form-control" />
                </div>
                <div className="form-group">
                    <button type="submit" className="btn btn-success">Add Product</button>
                </div>
            </form>
        </div>
    </div>
    
    </>)

}
export default Addproducts