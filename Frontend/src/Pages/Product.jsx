import ProductCard from "../Components/ProductCard";
import { useLoad } from "../Context/AppContext.jsx";

function Products(){
    const {products} = useLoad('products', '/products');
    return (
        <>
        <h2 className="mb-3">Our Products</h2>
          <div className="row g-3">
            {products.map((p) => 
  <div className="col-sm-6 col-lg-4" key={p._id}>
    <ProductCard product={p} />
  </div>
)}

          </div>
          {!products.length && <p>Products will appear here soon.</p>}
        </>
    )
}
export default Products;