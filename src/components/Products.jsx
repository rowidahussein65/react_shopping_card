import ProductCard from "./ProductCard";

function Products() {
    const products = [
        {id : 1 , name : "Iphone 16 Pro" , price : 80000} , 
        {id : 2 , name : "Macbook Pro" , price : 250000} , 
        {id : 3 , name : "Lenovo Loq" , price : 55000}
    ]
    return ( 
        <>
            <div className="container my-5 text-center">
                <h2>Products List</h2>
                <div className="row">
                    {
                        products.map(product => (
                            <div key={product.id}
                            className="col-lg-4 my-2">
                                <ProductCard product={product}/>
                            </div>
                        ))
                    }
                </div>
            </div>
        </>
     );
}

export default Products;