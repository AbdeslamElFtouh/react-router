import { Link } from "react-router-dom";

function NotFound() {
    return (
        <main className="container">
            <h3>ERROR 404: Pagina non trovata...</h3>
            <Link to="/" className="details-link">
                Torna alla home
            </Link>
        </main>
    );
}

export default NotFound;