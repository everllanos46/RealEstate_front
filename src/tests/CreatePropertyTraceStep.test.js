import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import CreatePropertyTraceStep from "../presentation/pages/CreatePropertyTracePage"; 

describe("CreatePropertyTraceStep", () => {
  let mockOnDataChange;
  let mockOnCancel;

  beforeEach(() => {
    mockOnDataChange = jest.fn();
    mockOnCancel = jest.fn();
  });

  test("renderiza correctamente los campos del formulario", () => {
    render(
      <CreatePropertyTraceStep
        onDataChange={mockOnDataChange}
        onCancel={mockOnCancel}
      />
    );

    expect(screen.getByLabelText(/fecha de venta/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/nombre/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/valor/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/impuesto/i)).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /cancelar/i })).toBeInTheDocument();
  });

  test("carga initialData correctamente", () => {
    const initialData = {
      trace: {
        dateSale: "2025-09-10",
        name: "Venta 1",
        value: 1000,
        tax: 190,
      },
    };

    render(
      <CreatePropertyTraceStep
        initialData={initialData}
        onDataChange={mockOnDataChange}
        onCancel={mockOnCancel}
      />
    );

    expect(screen.getByLabelText(/fecha de venta/i)).toHaveValue("2025-09-10");
    expect(screen.getByLabelText(/nombre/i)).toHaveValue("Venta 1");
    expect(screen.getByLabelText(/valor/i)).toHaveValue(1000);
    expect(screen.getByLabelText(/impuesto/i)).toHaveValue(190);
  });

  test("actualiza los inputs y llama a onDataChange", async () => {
    render(
      <CreatePropertyTraceStep
        onDataChange={mockOnDataChange}
        onCancel={mockOnCancel}
      />
    );

    const dateInput = screen.getByLabelText(/fecha de venta/i);
    const nameInput = screen.getByLabelText(/nombre/i);
    const valueInput = screen.getByLabelText(/valor/i);
    const taxInput = screen.getByLabelText(/impuesto/i);

    await userEvent.clear(dateInput);
    await userEvent.type(dateInput, "2025-09-10");

    await userEvent.clear(nameInput);
    await userEvent.type(nameInput, "Venta 2");

    await userEvent.clear(valueInput);
    await userEvent.type(valueInput, "5000");

    await userEvent.clear(taxInput);
    await userEvent.type(taxInput, "950");

    await waitFor(() => {
      expect(mockOnDataChange).toHaveBeenCalled();
      const lastCall = mockOnDataChange.mock.calls.at(-1)[0];
      expect(lastCall.trace.name).toBe("Venta 2");
      expect(lastCall.trace.value).toBe(5000);
      expect(lastCall.trace.tax).toBe(950);
      expect(lastCall.trace.dateSale.toISOString().split("T")[0]).toBe("2025-09-10");
    });
  });

  test("llama a onCancel al presionar el botón cancelar", () => {
    render(
      <CreatePropertyTraceStep
        onDataChange={mockOnDataChange}
        onCancel={mockOnCancel}
      />
    );

    const cancelButton = screen.getByRole("button", { name: /cancelar/i });
    fireEvent.click(cancelButton);

    expect(mockOnCancel).toHaveBeenCalled();
  });
});
