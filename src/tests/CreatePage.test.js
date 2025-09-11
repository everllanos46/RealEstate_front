import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CreatePage from "../presentation/pages/CreatePage";
import * as ownerService from "../application/services/owner/ownerService";
import * as propertyService from "../application/services/property/propertyService";
import * as propertyImageService from "../application/services/property/propertyImageService";
import * as propertyTraceService from "../application/services/propertyTrace/propertyTraceService";
import { BrowserRouter } from "react-router-dom";
import { fireEvent } from "@testing-library/react";

jest.mock("../application/services/owner/ownerService");
jest.mock("../application/services/property/propertyService");
jest.mock("../application/services/property/propertyImageService");
jest.mock("../application/services/propertyTrace/propertyTraceService");

const mockNavigate = jest.fn();
jest.mock("react-router-dom", () => ({
  ...jest.requireActual("react-router-dom"),
  useNavigate: () => mockNavigate,
}));

describe("CreatePage - flujo completo", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test("Renderiza la página y Stepper inicial", () => {
  render(<CreatePage />);
  

  expect(screen.getByText(/Datos del propietario/i)).toBeInTheDocument();
  expect(screen.getByText(/Datos de la propiedad/i)).toBeInTheDocument();
  expect(screen.getByText(/Datos del property trace/i)).toBeInTheDocument();

  const nextButton = screen.getByText(/Siguiente/i);
  expect(nextButton).toBeDisabled();
});
})
