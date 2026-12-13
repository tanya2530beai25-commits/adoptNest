import { useState, useRef, useMemo } from "react";
import { useSelector } from "react-redux";
import AnimalCard from "../components/AnimalCard";
import Loader from "../components/Loader";
import useLoadAnimals from "../hooks/useLoadAnimals";

function Home() {

    // get all animals from redux store
    const animals = useSelector((state) => state.animals);

    // load more animals from the API (loading + error states)
    const { loading, error, reload } = useLoadAnimals();

    // state for search and filter
    const [search, setSearch] = useState("");
    const [type, setType] = useState("All");

    // ref to the search box (used to focus it)
    const searchRef = useRef(null);

    // filter the animals array (useMemo: runs again only when these values change)
    const filteredAnimals = useMemo(() => {
        return animals.filter((animal) => {
            const matchesSearch =
                animal.name.toLowerCase().includes(search.toLowerCase()) ||
                animal.breed.toLowerCase().includes(search.toLowerCase());

            const matchesType = type === "All" || animal.type === type;

            return matchesSearch && matchesType;
        });
    }, [animals, search, type]);

    // clear search and filter, then put the cursor back in the search box
    function clearFilters() {
        setSearch("");
        setType("All");
        searchRef.current.focus();
    }

    return (
        <main>

            <section className="hero">
                <div className="hero-content">
                    <h2>Find a Friend. Give a Home. ❤️</h2>
                    <p>
                        Welcome to adoptNest, where rescued animals
                        get a second chance to find a loving family.
                    </p>
                </div>
            </section>

            <section className="animals-section">

                {/* Search and Filter */}
                <div className="filter-box">

                    <input
                        ref={searchRef}
                        type="text"
                        placeholder="Search by name or breed..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />

                    <select value={type} onChange={(e) => setType(e.target.value)}>
                        <option value="All">All Animals</option>
                        <option value="Dog">Dogs</option>
                        <option value="Cat">Cats</option>
                    </select>

                    <button className="btn btn-outline" onClick={clearFilters}>
                        Clear
                    </button>

                </div>

                {/* loading state */}
                {loading && <Loader text="Loading animals from the server..." />}

                {/* error state */}
                {error && (
                    <div className="error-box">
                        <p>{error}</p>
                        <button className="btn" onClick={reload}>Try Again</button>
                    </div>
                )}

                <p className="count">Showing {filteredAnimals.length} animals</p>

                {/* Animal Cards */}
                <div className="animal-container">

                    {filteredAnimals.length === 0 ? (
                        !loading && <p>No animals found.</p>
                    ) : (
                        filteredAnimals.map((animal) => (
                            <AnimalCard
                                key={animal.id}
                                id={animal.id}
                                name={animal.name}
                                type={animal.type}
                                age={animal.age}
                                image={animal.image}
                                description={animal.description}
                            />
                        ))
                    )}

                </div>

            </section>

        </main>
    );
}

export default Home;
