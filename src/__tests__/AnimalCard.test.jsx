import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import AnimalCard from "../components/AnimalCard";
import { renderWithProviders, sampleAnimals } from "../test-utils.jsx";

describe("AnimalCard", () => {
    const a = sampleAnimals[0];
    const card = <AnimalCard id={a.id} name={a.name} type={a.type} age={a.age} image={a.image} description={a.description} />;

    it("shows the animal details and a link", () => {
        renderWithProviders(card);
        expect(screen.getByText("Bruno")).toBeInTheDocument();
        expect(screen.getByText("2 Years", { exact: false })).toBeInTheDocument();
        expect(screen.getByRole("link", { name: /view details/i })).toHaveAttribute("href", "/animals/1");
    });

    it("changes the heart when favorite button is clicked", async () => {
        renderWithProviders(card);
        const heart = screen.getByRole("button");
        expect(heart).toHaveTextContent("🤍");
        await userEvent.click(heart);
        expect(heart).toHaveTextContent("❤️");
    });
});
