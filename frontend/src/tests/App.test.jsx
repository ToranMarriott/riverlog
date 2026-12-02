import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import resetDb from "../../../backend/tests/helpers/resetDb";
import App from "../App.jsx";

describe("App", () => {
  beforeEach(resetDb);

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

  test("on mount new trip form is rendered", () => {
    render(<App />);
    expect(screen.getByLabelText(/river name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/paddle difficulty/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/date of paddle/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/notes/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "Add trip" }),
    ).toBeInTheDocument();
  });

  test("submitting a new trip updates the trip history and clears the form", async () => {
    render(<App />);
    // Wait for existing trips to load to avoid a false positive.
    await screen.findByRole("heading", { name: "Tryweryn" });
    fireEvent.change(screen.getByLabelText(/river name/i), {
      target: { value: "Conwy" },
    });
    fireEvent.change(screen.getByLabelText(/paddle difficulty/i), {
      target: { value: 5 },
    });
    fireEvent.change(screen.getByLabelText(/date of paddle/i), {
      target: { value: "2026-11-30" },
    });
    fireEvent.change(screen.getByLabelText(/notes/i), {
      target: { value: "Another great paddle" },
    });
    expect(
      screen.queryByRole("heading", { name: "Conwy" }),
    ).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Add trip" }));
    expect(
      await screen.findByRole("heading", { name: "Conwy" }),
    ).toBeInTheDocument();
    // then check the form is empty
    expect(screen.getByLabelText(/river name/i)).toHaveValue("");
    expect(screen.getByLabelText(/paddle difficulty/i)).toHaveValue(null);
    expect(screen.getByLabelText(/date of paddle/i)).toHaveValue("");
    expect(screen.getByLabelText(/notes/i)).toHaveValue("");
  });

  test("clicking the delete button deletes the corresponding trip", async () => {
    render(<App />);
    await screen.findByRole("heading", { name: "Tryweryn" });
    fireEvent.click(screen.getByLabelText("Delete Tryweryn trip"));
    fireEvent.click(screen.getByRole("button", { name: "Delete trip" }));
    await waitFor(() => {
      expect(
        screen.queryByRole("heading", { name: "Tryweryn" }),
      ).not.toBeInTheDocument();
    });
    expect(
      await screen.findByRole("heading", { name: "Dart" }),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole("heading", { name: "Wye" }),
    ).toBeInTheDocument();
  });

  test("the modal opens when delete, and closes when cancel, is clicked", async () => {
    render(<App />);
    await screen.findByRole("heading", { name: "Tryweryn" });
    fireEvent.click(screen.getByLabelText("Delete Tryweryn trip"));
    expect(screen.getByRole("dialog")).toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
    expect(
      screen.queryByRole("heading", { name: "Tryweryn" }),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole("heading", { name: "Dart" }),
    ).toBeInTheDocument();
    expect(
      await screen.findByRole("heading", { name: "Wye" }),
    ).toBeInTheDocument();
  });

  test("the favorite icon updates className when clicked and represents the status visually", async () => {
    render(<App />);
    await screen.findByRole("heading", { name: "Dart" });
    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Favorite Dart trip" }),
      ).not.toHaveClass("active");
    });
    fireEvent.click(screen.getByRole("button", { name: "Favorite Dart trip" }));
    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Favorite Dart trip" }),
      ).toHaveClass("active");
      expect(
        screen.getByRole("button", { name: "Favorite Wye trip" }),
      ).not.toHaveClass("active");
    });
    fireEvent.click(screen.getByRole("button", { name: "Favorite Dart trip" }));
    await waitFor(() => {
      expect(
        screen.getByRole("button", { name: "Favorite Dart trip" }),
      ).not.toHaveClass("active");
      expect(
        screen.getByRole("button", { name: "Favorite Tryweryn trip" }),
      ).toHaveClass("active");
    });
  });
});
