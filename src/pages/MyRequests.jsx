import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { removeRequest } from "../store/requestsSlice";
import { useAuth } from "../context/AuthContext";

function MyRequests() {

    const dispatch = useDispatch();
    const { user } = useAuth();
    const requests = useSelector((state) => state.requests);

    // show only requests of the logged in user
    const myRequests = requests.filter((r) => r.username === user.username);

    return (
        <main>

            <section className="page-banner">
                <h2>My Adoption Requests 📋</h2>
                <p>Requests you have sent.</p>
            </section>

            <section className="requests-section">

                {myRequests.length === 0 ? (
                    <div className="simple-page">
                        <p>You have not sent any requests yet.</p>
                        <Link to="/" className="btn">Browse Animals</Link>
                    </div>
                ) : (
                    myRequests.map((req) => (
                        <div className="request-card" key={req.id}>

                            <div>
                                <h3>{req.animalName}</h3>
                                <p>Sent on: {req.date}</p>
                                <p>Name: {req.name} | Phone: {req.phone}</p>
                                <p>Housing: {req.housing} | Other pets: {req.otherPets}</p>
                            </div>

                            <button
                                className="btn btn-outline"
                                onClick={() => dispatch(removeRequest(req.id))}
                            >
                                Cancel
                            </button>

                        </div>
                    ))
                )}

            </section>

        </main>
    );
}

export default MyRequests;
