function SearchBar({ search, setSearch }) {
    return (
        <div className="search-wrap">
            <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cerca un prodotto..."
                className="search-input"
            />
        </div>
    );
}

export default SearchBar;