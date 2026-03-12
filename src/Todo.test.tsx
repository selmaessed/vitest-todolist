import TodoList from "./TodoList";
import { test, afterEach, expect, vi } from "vitest";
import { render, screen, cleanup, fireEvent } from "@testing-library/react";
import '@testing-library/jest-dom/vitest';

//  täs mockataan alert, jotta testi ei kaadu
window.alert = vi.fn();

afterEach(() => {
    cleanup();
});

test("add todo and clear todos", () => {
    render(<TodoList />);

    // Lisää todo
    const desc = screen.getByPlaceholderText("Description");
    fireEvent.change(desc, { target: { value: "Go to coffee" } });

    const date = screen.getByPlaceholderText("Date");
    fireEvent.change(date, { target: { value: "2025-11-20" } }); // YYYY-MM-DD

    const addButton = screen.getByText("Add");
    fireEvent.click(addButton);

    // Varmistaa et todo näkyy taulukossa
    expect(screen.getByRole("table")).toHaveTextContent(/go to coffee/i);

    // Klikkaa Clear-painiketta
    const clearButton = screen.getByText("Clear");
    fireEvent.click(clearButton);

    // Varmistaa ettei todo enää näy
    expect(screen.getByRole("table")).not.toHaveTextContent(/go to coffee/i);
});