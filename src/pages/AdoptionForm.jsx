import { useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addRequest } from "../store/requestsSlice";
import { useAuth } from "../context/AuthContext";
import useLoadAnimals from "../hooks/useLoadAnimals";

function AdoptionForm() {

    // id is optional: /adopt/3 pre-selects the animal, /adopt shows an empty dropdown
    const { id } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const { user } = useAuth();

    const animals = useSelector((state) => state.animals);

    // makes sure API animals are loaded (needed if this page is opened directly)
    useLoadAnimals();

    // form state (one object for all fields)
    const [form, setForm] = useState({
        animalId: id ? id : "",
        name: "",
        email: "",
        phone: "",
        housing: "",
        otherPets: "",
        reason: "",
        agree: false
    });

    const [errors, setErrors] = useState({});

    // runs when any field changes
    function handleChange(e) {
        const { name, value, type, checked } = e.target;

        setForm({
            ...form,
            [name]: type === "checkbox" ? checked : value
        });
    }

    // runs when form is submitted
    function handleSubmit(e) {
        e.preventDefault();   // stop page reload

        // validation
        const newErrors = {};

        if (form.animalId === "") {
            newErrors.animalId = "Please select an animal.";
        }
        if (form.name.trim() === "") {
            newErrors.name = "Please enter your name.";
        }
        if (!form.email.includes("@")) {
            newErrors.email = "Please enter a valid email.";
        }
        if (form.phone.length !== 10) {
            newErrors.phone = "Phone number must be 10 digits.";
        }
        if (form.housing === "") {
            newErrors.housing = "Please select your housing type.";
        }
        if (form.otherPets === "") {
            newErrors.otherPets = "Please choose Yes or No.";
        }
        if (form.reason.trim().length < 10) {
            newErrors.reason = "Please write at least 10 characters.";
        }
        if (!form.agree) {
            newErrors.agree = "You must agree to continue.";
        }

        setErrors(newErrors);

        // stop if there are errors
        if (Object.keys(newErrors).length > 0) {
            return;
        }

        // find the selected animal
        const animal = animals.find((a) => a.id === Number(form.animalId));

        // save request in redux
        dispatch(addRequest({
            id: Date.now(),
            username: user.username,
            animalId: animal.id,
            animalName: animal.name,
            name: form.name,
            email: form.email,
            phone: form.phone,
            housing: form.housing,
            otherPets: form.otherPets,
            reason: form.reason,
            date: new Date().toLocaleDateString()
        }));

        alert("Adoption request sent for " + animal.name + "!");
        navigate("/my-requests");
    }

    return (
        <main className="form-page">

            <section className="form-box">

                <h2>Adopt an Animal 🐾</h2>

                <form onSubmit={handleSubmit}>

                    <label>Select Animal</label>
                    <select name="animalId" value={form.animalId} onChange={handleChange}>
                        <option value="">Select an animal</option>
                        {animals.map((animal) => (
                            <option key={animal.id} value={animal.id}>
                                {animal.name} ({animal.type}, {animal.age} yrs)
                            </option>
                        ))}
                    </select>
                    {errors.animalId && <p className="error">{errors.animalId}</p>}

                    <label>Full Name</label>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter your name"
                    />
                    {errors.name && <p className="error">{errors.name}</p>}

                    <label>Email</label>
                    <input
                        type="text"
                        name="email"
                        value={form.email}
                        onChange={handleChange}
                        placeholder="Enter your email"
                    />
                    {errors.email && <p className="error">{errors.email}</p>}

                    <label>Phone Number</label>
                    <input
                        type="text"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        placeholder="10 digit number"
                    />
                    {errors.phone && <p className="error">{errors.phone}</p>}

                    <label>Housing Type</label>
                    <select name="housing" value={form.housing} onChange={handleChange}>
                        <option value="">Select</option>
                        <option value="Apartment">Apartment</option>
                        <option value="House">Independent House</option>
                        <option value="Farm">Farm / Large Property</option>
                    </select>
                    {errors.housing && <p className="error">{errors.housing}</p>}

                    <label>Do you have other pets?</label>
                    <div className="radio-row">
                        <label>
                            <input
                                type="radio"
                                name="otherPets"
                                value="Yes"
                                checked={form.otherPets === "Yes"}
                                onChange={handleChange}
                            /> Yes
                        </label>
                        <label>
                            <input
                                type="radio"
                                name="otherPets"
                                value="No"
                                checked={form.otherPets === "No"}
                                onChange={handleChange}
                            /> No
                        </label>
                    </div>
                    {errors.otherPets && <p className="error">{errors.otherPets}</p>}

                    <label>Why do you want to adopt?</label>
                    <textarea
                        name="reason"
                        rows="4"
                        value={form.reason}
                        onChange={handleChange}
                        placeholder="Write a few lines..."
                    ></textarea>
                    {errors.reason && <p className="error">{errors.reason}</p>}

                    <label className="checkbox-row">
                        <input
                            type="checkbox"
                            name="agree"
                            checked={form.agree}
                            onChange={handleChange}
                        /> I will take good care of this animal.
                    </label>
                    {errors.agree && <p className="error">{errors.agree}</p>}

                    <button type="submit" className="btn submit-btn">
                        Send Request
                    </button>

                </form>

            </section>

        </main>
    );
}

export default AdoptionForm;
