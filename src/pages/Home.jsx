import { useEffect, useState } from "react";
import SearchBar from "../components/SearchBar";
import ProductList from "../components/ProductList";

const API_URL = "https://fakestoreapi.com/products";

function Home() {
    const [products, setProducts] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetch(API_URL)
            .then((response) => response.json())
            .then((data) => setProducts(data))
            .catch((error) => console.log(error));

    }, []);

    const filteredProducts = products.filter((product) =>
        product.title.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <main className="container">
            <h1 className="page-title">Prodotti</h1>
            <SearchBar search={search} setSearch={setSearch} />
            <ProductList products={filteredProducts} />
        </main>
    );
}

export default Home;