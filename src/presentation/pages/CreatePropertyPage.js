import React, { useState } from 'react';
import { createNewProperty } from '../../application/services/property/propertyService';
import {
  Button,
  Container,
  TextField,
  Typography,
  Stack,
} from '@mui/material';
import { useNavigate } from 'react-router-dom';

export default function CreatePropertyPage() {
  const [form, setForm] = useState({ name: '', address: '', price: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const priceNum = parseFloat(form.price);
    const request = { ...form, price: priceNum, idOwner: 'owner-id' };
    const res = await createNewProperty(request);
    if (res.httpStatusCode === 200) {
      navigate('/');
    } else {
      alert(res.message);
    }
  };

  return (
    <Container sx={{ paddingY: 4 }}>
      <Typography variant="h5" gutterBottom>
        Crear nueva propiedad
      </Typography>
      <form onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <TextField
            label="Nombre"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            required
          />
          <TextField
            label="Dirección"
            value={form.address}
            onChange={(e) => setForm({ ...form, address: e.target.value })}
            required
          />
          <TextField
            label="Precio"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: e.target.value })}
            required
            type="number"
          />
          <Stack direction="row" spacing={2}>
            <Button type="submit" variant="contained">
              Crear
            </Button>
            <Button variant="outlined" onClick={() => navigate('/')}>
              Cancelar
            </Button>
          </Stack>
        </Stack>
      </form>
    </Container>
  );
}
