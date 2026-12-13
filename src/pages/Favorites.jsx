import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import AnimalCard from "../components/AnimalCard";

function Favorites() {

    const favorites = useSelector((state) => state.favorites);
    const animals = useSelector((state) => state.animals);

    // keep only the animals which are in favorites
    const favoriteAnimals = animals.filter((a) => favorites.includes(a.id));

    return (
        <main>

            <section className="page-banner">
                <h2>My Favorites ❤️</h2>
                <p>Animals you have saved.</p>
            </section>

            <section className="animals-section">

                {favoriteAnimals.length === 0 ? (
                    <div className="simple-page">
                        <p>You have not saved any animals yet.</p>
                        <Link to="/" className="btn">Browse Animals</Link>
                    </div>
                ) : (
                    <div className="animal-container">
                        {favoriteAnimals.map((animal) => (
                            <AnimalCard
                                key={animal.id}
                                id={animal.id}
                                name={animal.name}
                                type={animal.type}
                                age={animal.age}
                                image={animal.image}
                                description={animal.description}
                            />
                        ))}
                    </div>
                )}

            </section>

        </main>
    );
}

export default Favorites;
