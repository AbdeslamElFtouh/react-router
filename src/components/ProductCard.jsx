import { Link } from "react-router-dom";

function ProductCard({ product }) {
    return (
        <div className="card">
            <img src={product.image} alt={product.title} className="card-img" />
            <div className="card-body">
                <h3 className="card-title">{product.title}</h3>
                <p className="card-category">{product.category}</p>
                <p className="card-price">€ {product.price}</p>
                <Link to={`/product/${product.id}`} className="details-link">
                    Dettagli
                </Link>
            </div>
        </div>
    );
}

export default ProductCard;