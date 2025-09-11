import React, { useState, useEffect, useRef } from "react";
import {
  Container,
  Typography,
  Stack,
  TextField,
  Button,
  Card,
  CardMedia,
  CardContent,
  IconButton,
  Paper,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export default function CreatePropertyStep({
  initialData = null,
  onDataChange,
  onFormdataChange,
  onCancel,
  formDataProperty,
}) {
  const [form, setForm] = useState({
    name: "",
    address: "",
    price: "",
    imageFile: null,
    imagePreview: null,
  });

  const lastSentRef = useRef(null);
  const previewRef = useRef(null);
  const initialDataLoaded = useRef(false);

  const revokeIfObjectUrl = (url) => {
    if (url && typeof url === "string" && url.startsWith("blob:")) {
      URL.revokeObjectURL(url);
    }
  };

  useEffect(() => {
    if (!initialData || initialDataLoaded.current) return;
    initialDataLoaded.current = true;

    const { property, image } = initialData;
    const preview = image?.preview || null;
    previewRef.current = preview;

    setForm({
      name: property?.name || "",
      address: property?.address || "",
      price: property?.price || "",
      imageFile: image?.file || null,
      imagePreview: preview,
      idOwner: "",
    });

    
    if (
      onFormdataChange &&
      (!formDataProperty || !formDataProperty.get("file"))
    ) {
      const formData = new FormData();
      if (image?.file) formData.append("file", image.file);
      onFormdataChange(formData);
    }
  }, [initialData, onFormdataChange, formDataProperty]);

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "imageFile" && files && files.length > 0) {
      const file = files[0];
      revokeIfObjectUrl(previewRef.current);
      const preview = URL.createObjectURL(file);
      previewRef.current = preview;

      setForm((prev) => ({
        ...prev,
        imageFile: file,
        imagePreview: preview,
      }));

      if (onFormdataChange) {
        const formData = new FormData();
        formData.append("file", file);
        onFormdataChange(formData);
      }
    } else {
      setForm((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleRemoveImage = () => {
    revokeIfObjectUrl(previewRef.current);
    previewRef.current = null;
    setForm((prev) => ({ ...prev, imageFile: null, imagePreview: null }));

    if (onFormdataChange) {
      const formData = new FormData();
      onFormdataChange(formData);
    }
  };

  useEffect(() => {
    if (!formDataProperty) return;

    const file = formDataProperty.get("file");
    if (file) {
      revokeIfObjectUrl(previewRef.current);

      const preview = URL.createObjectURL(file);
      previewRef.current = preview;

      setForm((prev) => ({
        ...prev,
        imageFile: file,
        imagePreview: preview,
      }));
    }
  }, [formDataProperty]);

  useEffect(() => {
    return () => {
      revokeIfObjectUrl(previewRef.current);
      previewRef.current = null;
    };
  }, []);

  const isValid =
    form.name.trim() !== "" &&
    form.address.trim() !== "" &&
    form.price !== "" &&
    form.imageFile !== null &&
    !isNaN(parseFloat(form.price));

  useEffect(() => {
    if (typeof onDataChange !== "function") return;

    const payload = {
      property: {
        name: form.name,
        address: form.address,
        price: parseFloat(form.price) || 0,
        idOwner: "",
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
          Información de la propiedad
        </Typography>

        <Stack spacing={3}>
          <TextField
            label="Nombre"
            name="name"
            value={form.name}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Dirección"
            name="address"
            value={form.address}
            onChange={handleChange}
            required
            fullWidth
          />
          <TextField
            label="Precio"
            name="price"
            type="number"
            value={form.price}
            onChange={handleChange}
            required
            fullWidth
          />

          {/* Imagen */}
          <Stack spacing={1}>
            <Typography variant="subtitle2" color="text.secondary">
              Imagen
            </Typography>

            {!form.imagePreview ? (
              <Button variant="outlined" component="label">
                Seleccionar imagen
                <input
                  type="file"
                  name="imageFile"
                  accept="image/*"
                  hidden
                  data-testid="image-input"
                  onChange={handleChange}
                />
              </Button>
            ) : (
              <Card sx={{ maxWidth: 300 }}>
                <CardMedia
                  component="img"
                  height="180"
                  image={form.imagePreview}
                  alt="Vista previa"
                />
                <CardContent
                  sx={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    p: 1,
                  }}
                >
                  <Typography
                    variant="body2"
                    sx={{
                      textOverflow: "ellipsis",
                      overflow: "hidden",
                      whiteSpace: "nowrap",
                      maxWidth: "200px",
                    }}
                  >
                    {form.imageFile?.name}
                  </Typography>
                  <IconButton
                    aria-label="Eliminar"
                    onClick={handleRemoveImage}
                    size="small"
                    color="error"
                  >
                    <DeleteIcon />
                  </IconButton>
                </CardContent>
              </Card>
            )}
          </Stack>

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
