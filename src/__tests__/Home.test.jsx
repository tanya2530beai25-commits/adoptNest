import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Home from "../pages/Home";
import { renderWithProviders, mockFetchSuccess, mockFetchFailure } from "../test-utils.jsx";

describe("Home page (API + search/filter)", () => {
    it("shows loading first, then API animals with our own animals", async () => {
        mockFetchSuccess();
        renderWithProviders(<Home />);

        expect(screen.getByText(/loading animals/i)).toBeInTheDocument();
        expect(await screen.findByText("Chloe")).toBeInTheDocument();
        expect(screen.getByText("Bruno")).toBeInTheDocument();
        expect(screen.queryByText(/loading animals/i)).not.toBeInTheDocument();
    });

    it("shows an error and works again after Try Again", async () => {
        mockFetchFailure();
        renderWithProviders(<Home />);

        expect(await screen.findByText(/could not load animals/i)).toBeInTheDocument();

        mockFetchSuccess();
        await userEvent.click(screen.getByRole("button", { name: /try again/i }));

        expect(await screen.findByText("Chloe")).toBeInTheDocument();
        expect(screen.queryByText(/could not load animals/i)).not.toBeInTheDocument();
    });

    it("shows the empty message when search finds nothing", async () => {
        mockFetchSuccess();
        renderWithProviders(<Home />);
        await screen.findByText("Chloe");

        await userEvent.type(screen.getByPlaceholderText(/search by name/i), "zzzz");
        expect(screen.getByText("No animals found.")).toBeInTheDocument();
    });

    it("filters by type", async () => {
        mockFetchSuccess();
        renderWithProviders(<Home />);
        await screen.findByText("Chloe");

        await userEvent.selectOptions(screen.getByRole("combobox"), "Cat");
        expect(screen.getByText("Chloe")).toBeInTheDocument();
        expect(screen.queryByText("Bruno")).not.toBeInTheDocument();
    });
});
