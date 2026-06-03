import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

const API_URL = "https://fakestoreapi.com/products";

function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState({});

    useEffect(() => {
        fetch(`${API_URL}/${id}`)
            .then((response) => response.json())
            .then((data) => setProduct(data))
            .catch((error) => console.log(error));
    }, [id]);

    return (
        <main className="container">
            <Link to="/" className="back-link">
                Torna alla home
            </Link>

            <div className="details">
                <img src={product.image} alt={product.title} className="details-img" />
                <div className="details-info">
                    <h1>{product.title}</h1>
                    <p className="card-category">{product.category}</p>
                    <p className="card-price">€ {product.price}</p>
                    <p>{product.description}</p>
                </div>
            </div>
        </main>
    );
}

export default ProductDetails;