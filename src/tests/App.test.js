import { render, screen, act } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import App from "../App";

jest.mock("../infraestructure/http/propertyApi", () => ({
  getAllProperties: jest.fn(() =>
    Promise.resolve({ data: { properties: [], totalCount: 0 } })
  ),
}));

test("renderiza la barra de navegación con botones", async () => {
  await act(async () => {
    render(
        <App />
    );
  });
  expect(screen.getByText(/Real Estate/i)).toBeInTheDocument();

  expect(screen.getByRole("link", { name: /Propiedades/i })).toBeInTheDocument();
  expect(screen.getByRole("link", { name: /Crear Propiedad/i })).toBeInTheDocument();
});

test("renderiza el título de la página de propiedades por defecto", async () => {
  await act(async () => {
    render(
        <App />
    );
  });

  expect(
    screen.getByRole("heading", { name: /Propiedades/i, level: 4 })
  ).toBeInTheDocument();
});
