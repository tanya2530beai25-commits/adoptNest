import { render } from "@testing-library/react";
import { Provider } from "react-redux";
import { MemoryRouter } from "react-router-dom";
import { configureStore } from "@reduxjs/toolkit";
import { vi } from "vitest";
import animalsReducer from "./store/animalsSlice";
import favoritesReducer from "./store/favoritesSlice";
import requestsReducer from "./store/requestsSlice";
import { AuthProvider } from "./context/AuthContext";

export const sampleAnimals = [
    {
        id: 1,
        name: "Bruno",
        type: "Dog",
        breed: "Labrador Mix",
        age: 2,
        gender: "Male",
        location: "Chandigarh",
        image: "https://example.com/bruno.jpg",
        description: "Bruno is a friendly dog."
    }
];

// renders a component with redux, router and auth (like the real app)
export function renderWithProviders(ui, options = {}) {
    const { route = "/", animals = sampleAnimals } = options;

    const store = configureStore({
        reducer: {
            animals: animalsReducer,
            favorites: favoritesReducer,
            requests: requestsReducer
        },
        preloadedState: { animals: animals, favorites: [], requests: [] }
    });

    const result = render(
        <Provider store={store}>
            <MemoryRouter initialEntries={[route]}>
                <AuthProvider>{ui}</AuthProvider>
            </MemoryRouter>
        </Provider>
    );

    return { store, ...result };
}

// fake fetch: both APIs answer correctly
export function mockFetchSuccess() {
    vi.stubGlobal("fetch", vi.fn((url) => {
        if (url.includes("dog.ceo")) {
            return Promise.resolve({
                ok: true,
                json: async () => ({ message: ["https://example.com/dog.jpg"] })
            });
        }
        return Promise.resolve({
            ok: true,
            json: async () => [
                { id: "abys", name: "Abyssinian", description: "Active and curious. Loves climbing.", image: { url: "https://example.com/cat.jpg" } }
            ]
        });
    }));
}

// fake fetch: network is down
export function mockFetchFailure() {
    vi.stubGlobal("fetch", vi.fn(() => Promise.reject(new Error("Failed to fetch"))));
}
