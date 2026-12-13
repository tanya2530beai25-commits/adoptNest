import { describe, it, expect, vi } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Rescue from "../pages/Rescue";
import AdoptionForm from "../pages/AdoptionForm";
import { renderWithProviders, mockFetchSuccess } from "../test-utils.jsx";

describe("Rescue form", () => {
    it("shows validation errors when empty", async () => {
        renderWithProviders(<Rescue />);
        await userEvent.click(screen.getByRole("button", { name: /add animal/i }));

        expect(screen.getByText("Please enter the animal's name.")).toBeInTheDocument();
        expect(screen.getByText("Please select the animal type.")).toBeInTheDocument();
        expect(screen.getByText("Enter an age between 0 and 30.")).toBeInTheDocument();
        expect(screen.getByText("Please choose a gender.")).toBeInTheDocument();
    });

    it("adds the animal to the store when the form is valid", async () => {
        vi.stubGlobal("alert", vi.fn());
        const { store, container } = renderWithProviders(<Rescue />);

        await userEvent.type(screen.getByPlaceholderText("Enter name"), "Tommy");
        await userEvent.selectOptions(container.querySelector('select[name="type"]'), "Dog");
        await userEvent.type(screen.getByPlaceholderText("Enter age"), "2");
        await userEvent.click(screen.getByLabelText("Male"));
        await userEvent.type(screen.getByPlaceholderText("e.g. Mohali"), "Mohali");
        await userEvent.type(screen.getByPlaceholderText("Tell us about the animal..."), "A calm brown dog found near the market.");
        await userEvent.click(screen.getByRole("button", { name: /add animal/i }));

        expect(store.getState().animals[0].name).toBe("Tommy");
    });
});

describe("Adoption form", () => {
    it("shows validation errors when empty", async () => {
        mockFetchSuccess();
        localStorage.setItem("user", JSON.stringify({ username: "admin" }));
        renderWithProviders(<AdoptionForm />);

        await userEvent.click(screen.getByRole("button", { name: /send request/i }));

        expect(screen.getByText("Please select an animal.")).toBeInTheDocument();
        expect(screen.getByText("Please enter your name.")).toBeInTheDocument();
        expect(screen.getByText("Please enter a valid email.")).toBeInTheDocument();
        expect(screen.getByText("Phone number must be 10 digits.")).toBeInTheDocument();
        expect(screen.getByText("You must agree to continue.")).toBeInTheDocument();
    });
});
