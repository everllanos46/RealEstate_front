import { render, screen, act } from "@testing-library/react";
import { BrowserRouter } from "react-router-dom";
import App from "../App";

jest.mock("../infraestructure/http/propertyApi", () => ({
  getAllProperties: jest.fn(() =>
    Promise.resolve({ data: { properties: [], totalCount: 0 } })
  ),
}));

describe("App - navegación y páginas", () => {
  test("renderiza la barra de navegación con títulos y botones", async () => {
    await act(async () => {
      render(
          <App />
      );
    });

    // Verificar título (versión desktop y mobile)
    expect(screen.getByTestId("app-title")).toBeInTheDocument();
    expect(screen.getByTestId("app-title-xs")).toBeInTheDocument();

    // Botones de navegación
    expect(screen.getByTestId("nav-properties")).toBeInTheDocument();
    expect(screen.getByTestId("nav-create")).toBeInTheDocument();
  });

  test("renderiza la página de propiedades por defecto", async () => {
    await act(async () => {
      render(
          <App />
      );
    });

    // Verificar que el título principal de la página de propiedades se muestre
    expect(
      screen.getByRole("heading", { name: /Propiedades/i, level: 4 })
    ).toBeInTheDocument();
  });
});
