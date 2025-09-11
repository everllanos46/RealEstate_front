import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CreatePropertyStep from "../presentation/pages/CreatePropertyPage"; 

beforeAll(() => {
  global.URL.createObjectURL = jest.fn(() => "mocked-url");
  global.URL.revokeObjectURL = jest.fn();
});

afterAll(() => {
  global.URL.createObjectURL.mockRestore();
  global.URL.revokeObjectURL.mockRestore();
});

describe("CreatePropertyStep", () => {
  let mockOnDataChange, mockOnCancel, mockOnFormdataChange;

  beforeEach(() => {
    mockOnDataChange = jest.fn();
    mockOnCancel = jest.fn();
    mockOnFormdataChange = jest.fn();
  });

  test("renderiza correctamente los campos del formulario", () => {
    render(
      <CreatePropertyStep
        onDataChange={mockOnDataChange}
        onCancel={mockOnCancel}
        onFormdataChange={mockOnFormdataChange}
      />
    );

    expect(screen.getByLabelText(/nombre/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/dirección/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/precio/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /seleccionar imagen/i })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /cancelar/i })).toBeInTheDocument();
  });

  test("carga initialData correctamente", () => {
    const initialData = {
      property: { name: "Casa", address: "Calle 123", price: 1000 },
      image: null,
    };

    render(
      <CreatePropertyStep
        initialData={initialData}
        onDataChange={mockOnDataChange}
        onCancel={mockOnCancel}
        onFormdataChange={mockOnFormdataChange}
      />
    );

    expect(screen.getByLabelText(/nombre/i)).toHaveValue("Casa");
    expect(screen.getByLabelText(/dirección/i)).toHaveValue("Calle 123");
    expect(screen.getByLabelText(/precio/i)).toHaveValue(1000);
  });

  test("actualiza los inputs y llama a onDataChange", async () => {
    render(
      <CreatePropertyStep
        onDataChange={mockOnDataChange}
        onCancel={mockOnCancel}
        onFormdataChange={mockOnFormdataChange}
      />
    );

    const nameInput = screen.getByLabelText(/nombre/i);
    const addressInput = screen.getByLabelText(/dirección/i);
    const priceInput = screen.getByLabelText(/precio/i);

    await userEvent.clear(nameInput);
    await userEvent.type(nameInput, "Casa Nueva");
    await userEvent.clear(addressInput);
    await userEvent.type(addressInput, "Calle 456");
    await userEvent.clear(priceInput);
    await userEvent.type(priceInput, "2000");

    await waitFor(() => {
      expect(mockOnDataChange).toHaveBeenCalled();
      const lastCall = mockOnDataChange.mock.calls.at(-1)[0];
      expect(lastCall.property.name).toBe("Casa Nueva");
      expect(lastCall.property.address).toBe("Calle 456");
      expect(lastCall.property.price).toBe(2000);
    });
  });

  test("sube imagen y llama a onFormdataChange correctamente", async () => {
  render(
    <CreatePropertyStep
      onDataChange={mockOnDataChange}
      onCancel={mockOnCancel}
      onFormdataChange={mockOnFormdataChange}
    />
  );

  const file = new File(["dummy"], "house.png", { type: "image/png" });
  const fileInput = screen.getByTestId("image-input"); 

  global.URL.createObjectURL.mockReturnValueOnce("mocked-url");

  fireEvent.change(fileInput, { target: { files: [file] } });

  await waitFor(() => {
    expect(mockOnFormdataChange).toHaveBeenCalled();
    const img = screen.getByRole("img");
    expect(img).toHaveAttribute("src", "mocked-url");
  });
});


  test("llama a onCancel al presionar el botón cancelar", () => {
    render(
      <CreatePropertyStep
        onDataChange={mockOnDataChange}
        onCancel={mockOnCancel}
        onFormdataChange={mockOnFormdataChange}
      />
    );

    const cancelButton = screen.getByRole("button", { name: /cancelar/i });
    fireEvent.click(cancelButton);

    expect(mockOnCancel).toHaveBeenCalled();
  });
});
