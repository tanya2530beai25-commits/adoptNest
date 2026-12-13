import { memo } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { toggleFavorite } from "../store/favoritesSlice";

// Animal Card Component (uses props)
function AnimalCard(props) {

    const dispatch = useDispatch();
    const favorites = useSelector((state) => state.favorites);

    const isFavorite = favorites.includes(props.id);

    return (
        <div className="animal-card">

            <img src={props.image} alt={props.name} />

            <div className="card-content">

                <h3>{props.name}</h3>

                <p><strong>Type:</strong> {props.type}</p>
                <p><strong>Age:</strong> {props.age} Years</p>

                <p className="description">{props.description}</p>

                <div className="card-buttons">
                    <Link to={"/animals/" + props.id} className="btn">
                        View Details
                    </Link>

                    <button
                        className="fav-btn"
                        onClick={() => dispatch(toggleFavorite(props.id))}
                    >
                        {isFavorite ? "❤️" : "🤍"}
                    </button>
                </div>

            </div>
        </div>
    );
}

// memo: card re-renders only when its props or favorites change
export default memo(AnimalCard);
