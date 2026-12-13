import { describe, it, expect } from "vitest";
import { screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import Login from "../pages/Login";
import { renderWithProviders } from "../test-utils.jsx";

describe("Login page", () => {
    it("asks for both fields when empty", async () => {
        renderWithProviders(<Login />);
        await userEvent.click(screen.getByRole("button", { name: "Login" }));
        expect(screen.getByText("Please fill in both fields.")).toBeInTheDocument();
    });

    it("shows an error for wrong password", async () => {
        renderWithProviders(<Login />);
        await userEvent.type(screen.getByPlaceholderText("Enter your username"), "admin");
        await userEvent.type(screen.getByPlaceholderText("Enter your password"), "wrong");
        await userEvent.click(screen.getByRole("button", { name: "Login" }));
        expect(screen.getByText("Invalid username or password.")).toBeInTheDocument();
    });

    it("saves the user when login is correct", async () => {
        renderWithProviders(<Login />);
        await userEvent.type(screen.getByPlaceholderText("Enter your username"), "admin");
        await userEvent.type(screen.getByPlaceholderText("Enter your password"), "1234");
        await userEvent.click(screen.getByRole("button", { name: "Login" }));
        expect(JSON.parse(localStorage.getItem("user"))).toEqual({ username: "admin" });
    });
});
