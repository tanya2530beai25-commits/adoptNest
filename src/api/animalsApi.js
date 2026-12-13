// REST API calls: Dog CEO API (dogs) and The Cat API (cats)

const DOG_BREEDS = ["labrador", "beagle", "husky", "pug"];
const DOG_NAMES = ["Max", "Charlie", "Daisy", "Oscar"];
const CAT_NAMES = ["Chloe", "Leo", "Nala", "Tom"];
const CITIES = ["Chandigarh", "Patiala", "Mohali", "Rajpura"];

// make first letter capital
function capitalize(text) {
    return text.charAt(0).toUpperCase() + text.slice(1);
}

// get one image for every dog breed
async function getDogs() {
    const dogs = await Promise.all(
        DOG_BREEDS.map(async (breed, index) => {
            const response = await fetch("https://dog.ceo/api/breed/" + breed + "/images");

            if (!response.ok) {
                throw new Error("Dog API error: " + response.status);
            }

            const data = await response.json();

            return {
                id: 101 + index,
                name: DOG_NAMES[index],
                type: "Dog",
                breed: capitalize(breed),
                age: index + 1,
                gender: index % 2 === 0 ? "Male" : "Female",
                location: CITIES[index],
                image: data.message[0],
                description: DOG_NAMES[index] + " is a friendly " + capitalize(breed) + " who is waiting for a loving home.",
                source: "api"
            };
        })
    );

    return dogs;
}

// get cat breeds (with photos) from the cat API
async function getCats() {
    const response = await fetch("https://api.thecatapi.com/v1/breeds?limit=10");

    if (!response.ok) {
        throw new Error("Cat API error: " + response.status);
    }

    const breeds = await response.json();

    return breeds
        .filter((breed) => breed.image && breed.image.url)
        .slice(0, 4)
        .map((breed, index) => ({
            id: 201 + index,
            name: CAT_NAMES[index],
            type: "Cat",
            breed: breed.name,
            age: index + 1,
            gender: index % 2 === 0 ? "Female" : "Male",
            location: CITIES[index],
            image: breed.image.url,
            description: breed.description.split(". ")[0] + ".",
            source: "api"
        }));
}

// main function: gets dogs and cats together
export async function fetchApiAnimals() {
    const results = await Promise.allSettled([getDogs(), getCats()]);

    const animals = [];
    results.forEach((result) => {
        if (result.status === "fulfilled") {
            animals.push(...result.value);
        }
    });

    // both APIs failed
    if (animals.length === 0) {
        throw new Error("Could not load animals from the server. Check your internet and try again.");
    }

    return animals;
}
