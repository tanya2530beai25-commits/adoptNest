import "@testing-library/jest-dom/vitest";
import { afterEach, vi } from "vitest";

// clean saved data between tests
afterEach(() => {
    localStorage.clear();
    vi.unstubAllGlobals();
});
