import React, { useState, useEffect, useRef } from "react";
import {
  Container,
  Typography,
  Stack,
  TextField,
  Button,
  Card,
  CardContent,
  Avatar,
  IconButton,
  Paper,
} from "@mui/material";
import DeleteIcon from "@mui/icons-material/Delete";

export default function CreateOwnerStep({
  initialData = null,
  onDataChange,
  onCancel,
  onFormdataChange,
  formDataOwner,
}) {
  const [form, setForm] = useState({
    name: "",
    address: "",
    birthday: "",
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

    const { owner, image } = initialData;
    const preview = image?.preview || null;
    previewRef.current = preview;

    setForm({
      name: owner?.name || "",
      address: owner?.address || "",
      birthday: owner?.birthday
        ? new Date(owner.birthday).toISOString().split("T")[0]
        : "",
      imageFile: image?.file || null,
      imagePreview: preview,
    });

    if (onFormdataChange && (!formDataOwner || !formDataOwner.get("file"))) {
      const formData = new FormData();
      if (image?.file) formData.append("file", image.file);
      onFormdataChange(formData);
    }
  }, [initialData, onFormdataChange, formDataOwner]);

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
    if (!formDataOwner) return;
    const file = formDataOwner.get("file");
    if (file && file !== form.imageFile) {
      revokeIfObjectUrl(previewRef.current);
      const preview = URL.createObjectURL(file);
      previewRef.current = preview;

      setForm((prev) => ({
        ...prev,
        imageFile: file,
        imagePreview: preview,
      }));
    }
  }, [formDataOwner, form.imageFile]);

  useEffect(() => {
    return () => {
      revokeIfObjectUrl(previewRef.current);
      previewRef.current = null;
    };
  }, []);

  const isValid =
    form.name.trim() !== "" &&
    form.address.trim() !== "" &&
    form.birthday.trim() !== "" &&
    form.imageFile !== null;

  useEffect(() => {
    if (typeof onDataChange !== "function") return;

    const ownerData = {
      name: form.name,
      address: form.address,
      birthday: form.birthday ? new Date(form.birthday) : null,
    };

    const imageData = {
      file: form.imageFile,
      preview: form.imagePreview,
    };

    const payload = { owner: ownerData, image: imageData, isValid };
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
          Información del propietario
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
            label="Fecha de nacimiento"
            name="birthday"
            type="date"
            value={form.birthday}
            onChange={handleChange}
            InputLabelProps={{ shrink: true }}
            required
            fullWidth
          />

          <Stack spacing={1}>
            <Typography variant="subtitle2" color="text.secondary">
              Foto del propietario
            </Typography>

            {!form.imagePreview ? (
              <Button variant="outlined" component="label">
                Seleccionar imagen
                <input
                  type="file"
                  name="imageFile"
                  accept="image/*"
                  data-testid="image-input"
                  hidden
                  onChange={handleChange}
                />
              </Button>
            ) : (
              <Card sx={{ maxWidth: 300 }}>
                {form?.imageFile && (
                  <Avatar
                    src={form.imagePreview}
                    alt="Vista previa"
                    sx={{ width: 120, height: 120, margin: "0 auto", mt: 2 }}
                  />
                )}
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
                    data-testid="delete-image-button"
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
