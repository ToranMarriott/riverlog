import { render, screen } from "@testing-library/react";
import App from "../App.jsx";

describe("App", () => {
    test("on mount trips are rendered", async () => {
        render(<App />);
        expect(
            await screen.findByRole("heading", { name: "Tryweryn" }),
        ).toBeInTheDocument();
        expect(
            await screen.findByRole("heading", { name: "Dart" }),
        ).toBeInTheDocument();
        expect(
            await screen.findByRole("heading", { name: "Wye" }),
        ).toBeInTheDocument();
    });
});
