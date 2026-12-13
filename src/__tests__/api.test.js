import { describe, it, expect } from "vitest";
import { fetchApiAnimals } from "../api/animalsApi";
import { mockFetchSuccess, mockFetchFailure } from "../test-utils.jsx";

describe("fetchApiAnimals", () => {
    it("returns dogs and cats in our animal format", async () => {
        mockFetchSuccess();
        const animals = await fetchApiAnimals();

        const dogs = animals.filter((a) => a.type === "Dog");
        const cats = animals.filter((a) => a.type === "Cat");

        expect(dogs).toHaveLength(4);
        expect(cats).toHaveLength(1);
        expect(cats[0].breed).toBe("Abyssinian");
        expect(cats[0].description).toBe("Active and curious.");
        expect(animals.every((a) => a.source === "api")).toBe(true);
    });

    it("throws an error when the network is down", async () => {
        mockFetchFailure();
        await expect(fetchApiAnimals()).rejects.toThrow(/could not load animals/i);
    });
});
