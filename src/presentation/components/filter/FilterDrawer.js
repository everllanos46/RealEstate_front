import React, { useState } from "react";
import {
  Drawer,
  IconButton,
  Box,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Button,
  Slider,
  TextField,
  Divider,
} from "@mui/material";
import FilterListIcon from "@mui/icons-material/FilterList";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import ArrowBackIcon from "@mui/icons-material/ArrowBack";

export default function FiltrosDrawer({ onApply }) {
  const [open, setOpen] = useState(false);
  const [filtros, setFiltros] = useState({
    nombre: "",
    direccion: "",
    precio: [0, 1000000],
  });

  const toggleDrawer = (state) => () => {
    setOpen(state);
  };

  const handleChange = (key, value) => {
    setFiltros({ ...filtros, [key]: value });
  };

  const aplicarFiltros = () => {
    onApply({
      Nombre: filtros.nombre,
      Direccion: filtros.direccion,
      PrecioMinimo: filtros.precio[0],
      PrecioMaximo: filtros.precio[1],
    });
    setOpen(false);
  };

  const borrarFiltros = () => {
    const valoresIniciales = {
      nombre: "",
      direccion: "",
      precio: [0, 1000000],
    };
    setFiltros(valoresIniciales);
    onApply({
      Nombre: "",
      Direccion: "",
      PrecioMinimo: "",
      PrecioMaximo: "",
    });
  };

  return (
    <>
      <Button
        onClick={toggleDrawer(true)}
        color="primary"
        startIcon={<FilterListIcon />}
        sx={{ fontWeight: "bold", textTransform: "none" }}
      >
        Filtros
      </Button>

      <Drawer anchor="right" open={open} onClose={toggleDrawer(false)}>
        <Box
          sx={{
            width: 320,
            display: "flex",
            flexDirection: "column",
            height: "100%",
          }}
        >
          <Box
            sx={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              p: 2,
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <IconButton
                onClick={toggleDrawer(false)}
                size="small"
                aria-label="Cerrar filtros"
              >
                <ArrowBackIcon />
              </IconButton>
              <Typography variant="h6" sx={{ fontWeight: "bold" }}>
                Filtros
              </Typography>
            </Box>
            <Button
              onClick={borrarFiltros}
              color="inherit"
              sx={{ textTransform: "none", fontSize: "0.9rem" }}
            >
              Borrar filtros
            </Button>
          </Box>
          <Divider />

          <Box sx={{ flex: 1, overflowY: "auto", p: 2 }}>
            <Accordion defaultExpanded>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography>Nombre</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <TextField
                  label="Nombre"
                  fullWidth
                  size="small"
                  value={filtros.nombre}
                  onChange={(e) => handleChange("nombre", e.target.value)}
                />
              </AccordionDetails>
            </Accordion>

            <Accordion defaultExpanded>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography>Dirección</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <TextField
                  label="Dirección"
                  fullWidth
                  size="small"
                  value={filtros.direccion}
                  onChange={(e) => handleChange("direccion", e.target.value)}
                />
              </AccordionDetails>
            </Accordion>

            <Accordion defaultExpanded>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography>Precio</Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Slider
                  value={filtros.precio}
                  onChange={(e, newValue) => handleChange("precio", newValue)}
                  valueLabelDisplay="auto"
                  min={0}
                  max={1000000}
                  step={10000}
                />
                <Typography variant="body2">
                  ${filtros.precio[0]} - ${filtros.precio[1]}
                </Typography>
              </AccordionDetails>
            </Accordion>
          </Box>

          <Box sx={{ p: 2 }}>
            <Button
              variant="contained"
              color="primary"
              fullWidth
              onClick={aplicarFiltros}
            >
              Aplicar filtros
            </Button>
          </Box>
        </Box>
      </Drawer>
    </>
  );
}
