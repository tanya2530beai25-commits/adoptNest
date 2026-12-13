import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addAnimal } from "../store/animalsSlice";

// used when the user does not give an image link
const DEFAULT_IMAGE = "https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=500&q=80";

function Rescue() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    // form state (one object for all fields)
    const [form, setForm] = useState({
        name: "",
        type: "",
        breed: "",
        age: "",
        gender: "",
        location: "",
        image: "",
        description: ""
    });

    const [errors, setErrors] = useState({});

    function handleChange(e) {
        const { name, value } = e.target;

        setForm({
            ...form,
            [name]: value
        });
    }

    function handleSubmit(e) {
        e.preventDefault();   // stop page reload

        // validation
        const newErrors = {};

        if (form.name.trim() === "") {
            newErrors.name = "Please enter the animal's name.";
        }
        if (form.type === "") {
            newErrors.type = "Please select the animal type.";
        }
        if (form.age === "" || Number(form.age) < 0 || Number(form.age) > 30) {
            newErrors.age = "Enter an age between 0 and 30.";
        }
        if (form.gender === "") {
            newErrors.gender = "Please choose a gender.";
        }
        if (form.location.trim() === "") {
            newErrors.location = "Please enter where the animal was found.";
        }
        if (form.description.trim().length < 10) {
            newErrors.description = "Please write at least 10 characters.";
        }

        setErrors(newErrors);

        // stop if there are errors
        if (Object.keys(newErrors).length > 0) {
            return;
        }

        // save new animal in redux
        dispatch(addAnimal({
            id: Date.now(),
            name: form.name,
            type: form.type,
            breed: form.breed === "" ? "Mixed breed" : form.breed,
            age: Number(form.age),
            gender: form.gender,
            location: form.location,
            image: form.image === "" ? DEFAULT_IMAGE : form.image,
            description: form.description
        }));

        alert(form.name + " has been added to the rescued animals!");
        navigate("/");
    }

    return (
        <main className="form-page">

            <section className="form-box">

                <h2>Add a Rescued Animal 🚑</h2>

                <form onSubmit={handleSubmit}>

                    <label>Animal Name</label>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        placeholder="Enter name"
                    />
                    {errors.name && <p className="error">{errors.name}</p>}

                    <label>Animal Type</label>
                    <select name="type" value={form.type} onChange={handleChange}>
                        <option value="">Select</option>
                        <option value="Dog">Dog</option>
                        <option value="Cat">Cat</option>
                    </select>
                    {errors.type && <p className="error">{errors.type}</p>}

                    <label>Breed (optional)</label>
                    <input
                        type="text"
                        name="breed"
                        value={form.breed}
                        onChange={handleChange}
                        placeholder="e.g. Labrador"
                    />

                    <label>Age (years)</label>
                    <input
                        type="number"
                        name="age"
                        value={form.age}
                        onChange={handleChange}
                        placeholder="Enter age"
                    />
                    {errors.age && <p className="error">{errors.age}</p>}

                    <label>Gender</label>
                    <div className="radio-row">
                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="Male"
                                checked={form.gender === "Male"}
                                onChange={handleChange}
                            /> Male
                        </label>
                        <label>
                            <input
                                type="radio"
                                name="gender"
                                value="Female"
                                checked={form.gender === "Female"}
                                onChange={handleChange}
                            /> Female
                        </label>
                    </div>
                    {errors.gender && <p className="error">{errors.gender}</p>}

                    <label>Where was it found?</label>
                    <input
                        type="text"
                        name="location"
                        value={form.location}
                        onChange={handleChange}
                        placeholder="e.g. Mohali"
                    />
                    {errors.location && <p className="error">{errors.location}</p>}

                    <label>Photo Link (optional)</label>
                    <input
                        type="text"
                        name="image"
                        value={form.image}
                        onChange={handleChange}
                        placeholder="https://..."
                    />

                    <label>Description</label>
                    <textarea
                        name="description"
                        rows="4"
                        value={form.description}
                        onChange={handleChange}
                        placeholder="Tell us about the animal..."
                    ></textarea>
                    {errors.description && <p className="error">{errors.description}</p>}

                    <button type="submit" className="btn submit-btn">
                        Add Animal
                    </button>

                </form>

            </section>

        </main>
    );
}

export default Rescue;
