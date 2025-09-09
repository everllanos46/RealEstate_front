import React, { useState } from "react";
import { TextField, Button, Box, Typography } from "@mui/material";
import { createProperty } from "../../application/services/property/propertyService";

export default function PropertyForm({ onSuccess }) {
  const [form, setForm] = useState({
    name: "",
    address: "",
    price: "",
    idOwner: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await createProperty(form);
      setForm({ name: "", address: "", price: "", idOwner: "" });
      if (onSuccess) onSuccess();
    } catch (error) {
      console.error("Error creating property:", error);
    }
  };

  return (
    <Box component="form" onSubmit={handleSubmit} sx={{ p: 3, maxWidth: 400, mx: "auto" }}>
      <Typography variant="h6" mb={2}>
        Nueva Propiedad
      </Typography>
      <TextField
        label="Nombre"
        name="name"
        value={form.name}
        onChange={handleChange}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Dirección"
        name="address"
        value={form.address}
        onChange={handleChange}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Precio"
        name="price"
        type="number"
        value={form.price}
        onChange={handleChange}
        fullWidth
        margin="normal"
      />
      <TextField
        label="Id del Propietario"
        name="idOwner"
        value={form.idOwner}
        onChange={handleChange}
        fullWidth
        margin="normal"
      />
      <Button type="submit" variant="contained" color="primary" fullWidth sx={{ mt: 2 }}>
        Guardar
      </Button>
    </Box>
  );
}
