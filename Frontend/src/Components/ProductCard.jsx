import { Link } from "react-router-dom";
import { IMAGES, BOX } from "../Context/appState.js";

function ProductCard({ product }) {
  if (!product) return null;
  const boxRate =
    product.boxPrice ??
    (product.price == null ? null : product.price * BOX[product.size]);
  return (
    <div className="card h-100 text-center">
      <img
        className="product-img p-2"
        src={product.imageUrl || IMAGES[product.size]}
        alt={product.productName}
      />
      <div className="card-body">
        <h5>{product.productName}</h5>
        <span className="badge text-bg-info">{product.size}</span>
        <p className="mt-2">{product.description}</p>
        <p>{BOX[product.size]} bottles per box</p>
        {product.price != null && (
          <p className="mb-1">₹{product.price} per bottle</p>
        )}
        {boxRate != null && <p>₹{boxRate} per box</p>}
        <Link className="btn btn-primary" to="/order">
          Enquire
        </Link>
      </div>
    </div>
  );
}

export default ProductCard;
