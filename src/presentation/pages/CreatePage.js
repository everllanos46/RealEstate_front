import React, { useState } from "react";
import {
  Box,
  Stepper,
  Step,
  StepLabel,
  Button,
  Container,
  Snackbar,
  Alert,
  CircularProgress,
} from "@mui/material";
import CreateOwnerStep from "./CreateOwnerPage";
import CreatePropertyStep from "./CreatePropertyPage";
import CreatePropertyTraceStep from "./CreatePropertyTracePage";
import {
  createNewOwner,
  uploadOwner,
} from "../../application/services/owner/ownerService";
import { createNewProperty } from "../../application/services/property/propertyService";
import { uploadImage } from "../../application/services/property/propertyImageService";
import { createNewPropertyTrace } from "../../application/services/propertyTrace/propertyTraceService";
import { useNavigate } from "react-router-dom";
const steps = [
  "Datos del propietario",
  "Datos de la propiedad",
  "Datos del property trace",
];

export default function CreatePage() {
  const [activeStep, setActiveStep] = useState(0);
  const [ownerData, setOwnerData] = useState(null);
  const [propertyData, setPropertyData] = useState(null);
  const [traceData, setTraceData] = useState(null);
  const [formDataProperty, setFormDataProperty] = useState(new FormData());
  const [formDataOwner, setFormDataOwner] = useState(new FormData());
  const [loading, setLoading] = useState(false);
  const [snackbar, setSnackbar] = useState({
    open: false,
    message: "",
    severity: "success",
  });
  const handleNext = () => setActiveStep((prev) => prev + 1);
  const handleBack = () => setActiveStep((prev) => prev - 1);

  const navigate = useNavigate();

  const handleRegister = async () => {
    try {
      setLoading(true);

      const responseCreateOwner = await createNewOwner(ownerData.owner);
      const idOwner = responseCreateOwner.data.data.idOwner;

      const newProperty = {
        ...propertyData.property,
        idOwner,
      };

      await uploadOwner(idOwner, formDataOwner);

      const responseCreateProperty = await createNewProperty(newProperty);
      const idProperty = responseCreateProperty.data.idProperty;

      const newTrace = {
        ...traceData.trace,
        idProperty,
      };
      setTraceData((prev) => ({
        ...prev,
        trace: newTrace,
      }));

      await uploadImage(idProperty, formDataProperty);

      await createNewPropertyTrace(newTrace);

      setLoading(false);
      showSnackbar("¡Registro completado!", "success");

      await new Promise((resolve) => setTimeout(resolve, 1500));
      navigate("/");
    } catch (error) {
      console.error(error);
      showSnackbar("Ocurrió un error al registrar los datos.", "error");
      setLoading(false);
    }
  };

  const showSnackbar = (message, severity = "success") => {
    setSnackbar({ open: true, message, severity });
  };

  return (
    <Container sx={{ py: 4 }}>
      <Stepper activeStep={activeStep} sx={{ mb: 3 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>
      {loading && (
        <Box
          sx={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100vw",
            height: "100vh",
            bgcolor: "rgba(0,0,0,0.4)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          }}
        >
          <CircularProgress size={80} thickness={4} />
        </Box>
      )}
      <Box>
        {activeStep === 0 && (
          <CreateOwnerStep
            initialData={ownerData}
            onDataChange={(data) => setOwnerData(data)}
            onFormdataChange={(formData) => setFormDataOwner(formData)}
            formDataOwner={formDataOwner}
          />
        )}

        {activeStep === 1 && (
          <CreatePropertyStep
            initialData={propertyData}
            onDataChange={(data) => setPropertyData(data)}
            onFormdataChange={(formData) => setFormDataProperty(formData)}
            formDataProperty={formDataProperty}
          />
        )}

        {activeStep === 2 && (
          <CreatePropertyTraceStep
            initialData={traceData}
            onDataChange={(data) => setTraceData(data)}
          />
        )}

        <Box sx={{ mt: 2 }}>
          <Button
            disabled={activeStep === 0}
            onClick={handleBack}
            sx={{ mr: 1 }}
          >
            Atrás
          </Button>

          {/* 🔹 Botón dinámico */}
          {activeStep < steps.length - 1 ? (
            <Button
              variant="contained"
              onClick={handleNext}
              disabled={
                (activeStep === 0 && !ownerData?.isValid) ||
                (activeStep === 1 && !propertyData?.isValid) ||
                (activeStep === 2 && !traceData?.isValid)
              }
            >
              {activeStep === 2 ? "Registrar" : "Siguiente"}
            </Button>
          ) : (
            <Button
              variant="contained"
              onClick={handleRegister}
              disabled={!traceData?.isValid}
            >
              Registrar
            </Button>
          )}
        </Box>
      </Box>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={4000}
        onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
        anchorOrigin={{ vertical: "top", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbar((prev) => ({ ...prev, open: false }))}
          severity={snackbar.severity}
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </Container>
  );
}
