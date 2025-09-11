import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CreateOwnerStep from "../presentation/pages/CreateOwnerPage";
beforeAll(() => {
  global.URL.createObjectURL = jest.fn(() => "mocked-url");
  global.URL.revokeObjectURL = jest.fn();
});

afterAll(() => {
  global.URL.createObjectURL.mockRestore();
  global.URL.revokeObjectURL.mockRestore();
});

describe("CreateOwnerStep", () => {
  let mockOnDataChange, mockOnCancel, mockOnFormdataChange;

  beforeEach(() => {
    mockOnDataChange = jest.fn();
    mockOnCancel = jest.fn();
    mockOnFormdataChange = jest.fn();
  });

  test("renderiza correctamente los campos del formulario", () => {
    render(
      <CreateOwnerStep
        onDataChange={mockOnDataChange}
        onCancel={mockOnCancel}
        onFormdataChange={mockOnFormdataChange}
      />
    );

    expect(screen.getByLabelText(/nombre/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/dirección/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/fecha de nacimiento/i)).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /seleccionar imagen/i })
    ).toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: /cancelar/i })
    ).toBeInTheDocument();
  });

  test("carga initialData correctamente", () => {
    const initialData = {
      owner: { name: "Everth", address: "Calle 123", birthday: "1990-01-01" },
      image: null,
    };

    render(
      <CreateOwnerStep
        initialData={initialData}
        onDataChange={mockOnDataChange}
        onCancel={mockOnCancel}
        onFormdataChange={mockOnFormdataChange}
      />
    );

    expect(screen.getByLabelText(/nombre/i)).toHaveValue("Everth");
    expect(screen.getByLabelText(/dirección/i)).toHaveValue("Calle 123");
    expect(screen.getByLabelText(/fecha de nacimiento/i)).toHaveValue(
      "1990-01-01"
    );
  });

  test("actualiza los inputs y llama a onDataChange", async () => {
    render(
      <CreateOwnerStep
        onDataChange={mockOnDataChange}
        onCancel={mockOnCancel}
        onFormdataChange={mockOnFormdataChange}
      />
    );

    const nameInput = screen.getByLabelText(/nombre/i);
    const addressInput = screen.getByLabelText(/dirección/i);
    const birthdayInput = screen.getByLabelText(/fecha de nacimiento/i);

    await userEvent.clear(nameInput);
    await userEvent.type(nameInput, "Everth");
    await userEvent.clear(addressInput);
    await userEvent.type(addressInput, "Calle 123");
    await userEvent.clear(birthdayInput);
    await userEvent.type(birthdayInput, "1990-01-01");

    await waitFor(() => {
      expect(mockOnDataChange).toHaveBeenCalled();
      const lastCall = mockOnDataChange.mock.calls.at(-1)[0];
      expect(lastCall.owner.name).toBe("Everth");
      expect(lastCall.owner.address).toBe("Calle 123");
      expect(
        new Date(lastCall.owner.birthday).toISOString().split("T")[0]
      ).toBe("1990-01-01");
    });
  });

  test("sube imagen y llama a onFormdataChange correctamente", async () => {
    render(
      <CreateOwnerStep
        onDataChange={mockOnDataChange}
        onCancel={mockOnCancel}
        onFormdataChange={mockOnFormdataChange}
      />
    );

    const file = new File(["dummy"], "photo.png", { type: "image/png" });
    const fileInput = screen.getByTestId("image-input");

    global.URL.createObjectURL.mockReturnValueOnce("mocked-url");

    fireEvent.change(fileInput, { target: { files: [file] } });

    await waitFor(() => {
      expect(mockOnFormdataChange).toHaveBeenCalled();

      const avatar = screen.getByRole("img", { name: /vista previa/i });
      expect(avatar).toHaveAttribute("src", "mocked-url");
    });
  });


  test("llama a onCancel al presionar el botón cancelar", () => {
    render(
      <CreateOwnerStep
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
