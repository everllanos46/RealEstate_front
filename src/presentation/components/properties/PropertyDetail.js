import React, { useState, useEffect } from "react";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  CardMedia,
  Stack,
  Paper,
  Divider,
} from "@mui/material";
import { getById } from "../../../application/services/property/propertyService";

export default function PropertyDetailModal({ open, onClose, propertyId }) {
  const [property, setProperty] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!open || !propertyId) return;

    const fetchProperty = async () => {
      try {
        setLoading(true);
        const response = await getById(propertyId);
        const data = response.data;
        const simplified = {
          idProperty: data.idProperty,
          name: data.name,
          address: data.address,
          price: data.price,
          imageUrl: data.imageUrl,
          owner: {
            name: data.owner.name,
            address: data.owner.address,
            photo: data.owner.photo,
          },
          lastTrace: {
            dateSale: data.propertyTraceDto?.dateSale,
            name: data.propertyTraceDto?.name,
            value: data.propertyTraceDto?.value,
            tax: data.propertyTraceDto?.tax,
          },
        };
        setProperty(simplified);
      } catch (error) {
        console.error("Error al obtener propiedad:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProperty();
  }, [open, propertyId]);

  if (!open) return null;

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      {loading ? (
        <DialogContent>
          <Typography>Cargando...</Typography>
        </DialogContent>
      ) : property ? (
        <>
          <DialogTitle sx={{ textAlign: "center" }}>
            {property.name}
          </DialogTitle>
          <DialogContent>
            {property.imageUrl ? (
              <CardMedia
                component="img"
                image={property.imageUrl}
                alt={property.name}
                sx={{
                  width: "100%",
                  height: 220,
                  objectFit: "cover",
                  borderRadius: 2,
                  mb: 2,
                }}
              />
            ) : (
              <Box
                sx={{
                  width: "100%",
                  height: 220,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  borderRadius: 2,
                  mb: 2,
                  bgcolor: "grey.300",
                }}
              >
                <Typography color="grey.600">Sin imagen</Typography>
              </Box>
            )}

            <Paper sx={{ p: 2, mb: 2, borderRadius: 2 }} variant="outlined">
              <Typography variant="body1" gutterBottom>
                <strong>Dirección:</strong> {property.address}
              </Typography>
              <Typography variant="body1" gutterBottom>
                <strong>Precio:</strong> ${property.price}
              </Typography>
            </Paper>

            <Paper sx={{ p: 2, mb: 2, borderRadius: 2 }} variant="outlined">
              <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                Propietario
              </Typography>
              <Stack direction="row" spacing={2} alignItems="center">
                <Box>
                  <Typography variant="body2">
                    <strong>Nombre:</strong> {property.owner.name}
                  </Typography>
                  <Typography variant="body2">
                    <strong>Dirección:</strong> {property.owner.address}
                  </Typography>
                </Box>
              </Stack>
            </Paper>

            {property.lastTrace && (
              <Paper sx={{ p: 2, borderRadius: 2 }} variant="outlined">
                <Typography variant="subtitle1" gutterBottom fontWeight="bold">
                  Property Trace
                </Typography>
                <Divider sx={{ mb: 1 }} />
                <Typography variant="body2">
                  <strong>Nombre:</strong> {property.lastTrace.name}
                </Typography>
                <Typography variant="body2">
                  <strong>Valor:</strong> ${property.lastTrace.value}
                </Typography>
                <Typography variant="body2">
                  <strong>Impuesto:</strong> {property.lastTrace.tax}%
                </Typography>
                <Typography variant="body2">
                  <strong>Fecha:</strong>{" "}
                  {new Date(property.lastTrace.dateSale).toLocaleDateString()}
                </Typography>
              </Paper>
            )}
          </DialogContent>
          <DialogActions sx={{ justifyContent: "center", pb: 2 }}>
            <Button onClick={onClose} variant="contained" color="primary">
              Cerrar
            </Button>
          </DialogActions>
        </>
      ) : (
        <DialogContent>
          <Typography>No se encontró información de la propiedad.</Typography>
        </DialogContent>
      )}
    </Dialog>
  );
}
