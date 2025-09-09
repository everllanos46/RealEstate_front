import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import PropertiesPage from './presentation/pages/PropertiesPage';
import CreatePropertyPage from './presentation/pages/CreatePropertyPage';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';

function App() {
  return (
    <BrowserRouter>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Real Estate
          </Typography>
          <Button color="inherit" component={Link} to="/">
            Propiedades
          </Button>
          <Button color="inherit" component={Link} to="/create">
            Crear Propiedad
          </Button>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg">
        <Box mt={4}>
          <Routes>
            <Route path="/" element={<PropertiesPage />} />
            <Route path="/create" element={<CreatePropertyPage />} />
          </Routes>
        </Box>
      </Container>
    </BrowserRouter>
  );
}

export default App;
