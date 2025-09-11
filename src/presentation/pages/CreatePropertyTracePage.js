import React, { useState, useEffect, useRef } from "react";
import {
  Container,
  Typography,
  Stack,
  TextField,
  Button,
  Paper,
} from "@mui/material";

export default function CreatePropertyTraceStep({
  initialData = null,
  onDataChange,
  onCancel,
}) {
  const [form, setForm] = useState({
    dateSale: "",
    name: "",
    value: "",
    tax: "",
    idProperty: "", 
  });

  const lastSentRef = useRef(null);
  const initialLoadedRef = useRef(false);

  useEffect(() => {
    if (!initialData) return;
    if (initialLoadedRef.current) return;

    setForm({
      dateSale: initialData.trace.dateSale
        ? new Date(initialData.trace.dateSale).toISOString().split("T")[0]
        : "",
      name: initialData.trace.name || "",
      value: initialData.trace.value || "",
      tax: initialData.trace.tax || "",
      idProperty: "", 
    });

    initialLoadedRef.current = true;
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const isValid =
    form.dateSale &&
    form.name.trim() !== "" &&
    form.value !== "" &&
    !isNaN(parseFloat(form.value)) &&
    form.tax !== "" &&
    !isNaN(parseFloat(form.tax));

  useEffect(() => {
    if (typeof onDataChange !== "function") return;

    const payload = {
      trace: {
        dateSale: form.dateSale ? new Date(form.dateSale) : null,
        name: form.name,
        value: parseFloat(form.value) || 0,
        tax: parseFloat(form.tax) || 0,
        idProperty: "", 
      },
      isValid,
    };

    const currJson = JSON.stringify(payload);
    if (lastSentRef.current !== currJson) {
      onDataChange(payload);
      lastSentRef.current = currJson;
    }
  }, [form, isValid, onDataChange]);

  return (
    <Container maxWidth="sm" sx={{ py: 4 }}>
      <Paper elevation={3} sx={{ p: 4, borderRadius: 3 }}>
        <Typography variant="h5" gutterBottom fontWeight="bold">
          Información del Property Trace
        </Typography>

        <Stack spacing={3}>
          <TextField
            label="Fecha de venta"
            name="dateSale"
            type="date"
            value={form.dateSale}
            onChange={handleChange}
            InputLabelProps={{ shrink: true }}
            required
            fullWidth
          />
          <TextField
            label="Nombre"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Valor"
            name="value"
            type="number"
            value={form.value}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Impuesto"
            name="tax"
            type="number"
            value={form.tax}
            onChange={handleChange}
            required
            fullWidth
          />

          {onCancel && (
            <Button variant="outlined" onClick={onCancel}>
              Cancelar
            </Button>
          )}
        </Stack>
      </Paper>
    </Container>
  );
}
