import { describe, it, expect } from "vitest";
import animalsReducer, { addAnimal, removeAnimal, setApiAnimals } from "../store/animalsSlice";
import favoritesReducer, { toggleFavorite } from "../store/favoritesSlice";
import requestsReducer, { addRequest, removeRequest } from "../store/requestsSlice";

describe("animalsSlice", () => {
    it("adds a rescued animal at the top", () => {
        const state = animalsReducer([{ id: 1 }], addAnimal({ id: 2 }));
        expect(state[0].id).toBe(2);
        expect(state).toHaveLength(2);
    });

    it("removes an animal by id", () => {
        const state = animalsReducer([{ id: 1 }, { id: 2 }], removeAnimal(1));
        expect(state).toEqual([{ id: 2 }]);
    });

    it("replaces only the API animals", () => {
        const start = [{ id: 1 }, { id: 101, source: "api" }];
        const state = animalsReducer(start, setApiAnimals([{ id: 102, source: "api" }]));
        expect(state.map((a) => a.id)).toEqual([1, 102]);
    });
});

describe("favoritesSlice", () => {
    it("adds and removes a favorite", () => {
        let state = favoritesReducer([], toggleFavorite(3));
        expect(state).toEqual([3]);
        state = favoritesReducer(state, toggleFavorite(3));
        expect(state).toEqual([]);
    });
});

describe("requestsSlice", () => {
    it("adds and removes a request", () => {
        let state = requestsReducer([], addRequest({ id: 10, animalName: "Bruno" }));
        expect(state).toHaveLength(1);
        state = requestsReducer(state, removeRequest(10));
        expect(state).toHaveLength(0);
    });
});
