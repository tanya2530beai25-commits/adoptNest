import { useState, useEffect, useCallback } from "react";
import { useDispatch, useSelector } from "react-redux";
import { setApiAnimals } from "../store/animalsSlice";
import { fetchApiAnimals } from "../api/animalsApi";

// loads animals from the API (only if they are not already in the store)
function useLoadAnimals() {

    const dispatch = useDispatch();
    const animals = useSelector((state) => state.animals);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const hasApiAnimals = animals.some((animal) => animal.source === "api");

    const reload = useCallback(async () => {
        setLoading(true);
        setError("");

        try {
            const list = await fetchApiAnimals();
            dispatch(setApiAnimals(list));
        } catch (err) {
            setError(err.message);
        }

        setLoading(false);
    }, [dispatch]);

    useEffect(() => {
        if (!hasApiAnimals) {
            reload();
        }
    }, []);

    return { loading, error, reload };
}

export default useLoadAnimals;
