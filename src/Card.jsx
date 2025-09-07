function Card(props){

    return(<>
        <div className="card">
            <div className="card-header">
                <img src={props.product.productImage} alt="" className="card-img-top" />
            </div>
            <div className="card-body">
                <h2 className="card-title">{props.product.productName}</h2>
                <p>Description : {props.product.productDescription}</p>
                <p>Price : {props.product.productPrice}</p>
            </div>
            <div className="card-footer">
                <button className="btn btn-warning">Add to Cart</button>
                <button className="btn btn-success">Buy Now</button>
            </div>
        </div>
    
    </>)


}
export default Card;