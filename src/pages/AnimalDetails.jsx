import { useParams, Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../store/favoritesSlice";
import { removeAnimal } from "../store/animalsSlice";
import Loader from "../components/Loader";
import useLoadAnimals from "../hooks/useLoadAnimals";

function AnimalDetails() {

    // get id from the URL
    const { id } = useParams();

    const dispatch = useDispatch();
    const navigate = useNavigate();
    const favorites = useSelector((state) => state.favorites);
    const animals = useSelector((state) => state.animals);

    // makes sure API animals are loaded (needed if this page is opened directly)
    const { loading, error, reload } = useLoadAnimals();

    // find the animal with this id
    const animal = animals.find((a) => a.id === Number(id));

    if (!animal && loading) {
        return <Loader text="Loading animal..." />;
    }

    if (!animal && error) {
        return (
            <main className="simple-page">
                <div className="error-box">
                    <p>{error}</p>
                    <button className="btn" onClick={reload}>Try Again</button>
                </div>
            </main>
        );
    }

    if (!animal) {
        return (
            <main className="simple-page">
                <h2>Animal not found</h2>
                <Link to="/" className="btn">Back to Home</Link>
            </main>
        );
    }

    const isFavorite = favorites.includes(animal.id);

    // remove this animal from the list
    function handleRemove() {
        const sure = window.confirm("Remove " + animal.name + " from the list?");

        if (sure) {
            // also take it out of favorites if it was saved
            if (isFavorite) {
                dispatch(toggleFavorite(animal.id));
            }
            dispatch(removeAnimal(animal.id));
            navigate("/");
        }
    }

    return (
        <main className="details-page">

            <img src={animal.image} alt={animal.name} />

            <div className="details-info">

                <h2>{animal.name}</h2>

                <p><strong>Type:</strong> {animal.type}</p>
                <p><strong>Breed:</strong> {animal.breed}</p>
                <p><strong>Age:</strong> {animal.age} Years</p>
                <p><strong>Gender:</strong> {animal.gender}</p>
                <p><strong>Location:</strong> {animal.location}</p>

                <p className="description">{animal.description}</p>

                <div className="card-buttons">
                    <Link to={"/adopt/" + animal.id} className="btn">
                        Adopt {animal.name}
                    </Link>

                    <button
                        className="btn btn-outline"
                        onClick={() => dispatch(toggleFavorite(animal.id))}
                    >
                        {isFavorite ? "❤️ Saved" : "🤍 Save"}
                    </button>

                    <button className="btn btn-danger" onClick={handleRemove}>
                        🗑 Remove
                    </button>
                </div>

            </div>

        </main>
    );
}

export default AnimalDetails;
