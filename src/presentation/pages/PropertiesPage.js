import React, { useEffect, useState } from "react";
import { fetchAllProperties } from "../../application/services/property/propertyService";
import PropertyCard from "../components/properties/PropertyCard";
import { Grid, Typography, Pagination, Box } from "@mui/material";
import FiltrosDrawer from "../components/filter/FilterDrawer";

export default function PropertiesPage() {
  const [properties, setProperties] = useState([]);
  const [page, setPage] = useState(1);
  const [totalCount, setTotalCount] = useState(0);
  const itemsPerPage = 6;

  const [filters, setFilters] = useState({
    Nombre: "",
    Direccion: "",
    PrecioMinimo: "",
    PrecioMaximo: "",
  });

  useEffect(() => {
    loadProperties(page, filters);
  }, [page, filters]);

  const loadProperties = async (currentPage, appliedFilters) => {
    try {
      const res = await fetchAllProperties({
        ...appliedFilters,
        Pagina: currentPage,
        TamanoPagina: itemsPerPage,
      });

      setProperties(res?.data?.properties || []);
      setTotalCount(res?.data?.totalCount || 0);
    } catch (error) {
      console.error("Error cargando propiedades:", error);
      setProperties([]);
      setTotalCount(0);
    }
  };

  const handleApplyFilters = (newFilters) => {
    setFilters(newFilters);
    setPage(1);
    loadProperties(1, newFilters);
  };

  const totalPages = Math.ceil(totalCount / itemsPerPage);

  return (
    <Box
      maxWidth="xl"
      sx={{
        paddingY: 4,
        paddingX: { xs: 2, md: 6 },
        display: "flex",
        flexDirection: "column",
        minHeight: "80vh",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography variant="h4">Propiedades</Typography>
        <FiltrosDrawer onApply={handleApplyFilters} />
      </Box>

      <Box sx={{ flex: 1 }}>
        {properties.length === 0 ? (
          <Box sx={{ display: "flex", justifyContent: "center", mt: 6 }}>
            <Typography variant="h6" color="text.secondary">
              No se encuentra información
            </Typography>
          </Box>
        ) : (
          <Grid
            container
            spacing={3}
            justifyContent="center"
            sx={{
              minHeight: { xs: "400px", md: "600px" },
            }}
          >
            {properties.map((p) => (
              <Grid item xs={12} sm={6} md={4} key={p.idProperty}>
                <PropertyCard property={p} />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>

      {totalPages > 1 && (
        <Box sx={{ display: "flex", justifyContent: "center", mt: 4 }}>
          <Pagination
            count={totalPages}
            page={page}
            onChange={(e, value) => setPage(value)}
            color="primary"
          />
        </Box>
      )}
    </Box>
  );
}
