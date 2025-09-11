import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import PropertiesPage from './presentation/pages/PropertiesPage';
import CreatePage from './presentation/pages/CreatePage';

import AppBar from '@mui/material/AppBar';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Menu from '@mui/material/Menu';
import MenuItem from '@mui/material/MenuItem';
import Container from '@mui/material/Container';
import Box from '@mui/material/Box';
import MenuIcon from '@mui/icons-material/Menu';

function App() {
  const [anchorEl, setAnchorEl] = useState(null);

  const handleMenuOpen = (event) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  return (
    <BrowserRouter>
      <AppBar position="static">
        <Toolbar>
          <Typography variant="h6" data-testid="app-title" sx={{ flexGrow: 1, display: { xs: 'none', sm: 'block' } }}>
            Real Estate
          </Typography>
          <Typography  data-testid="app-title-xs" variant="h6" sx={{ flexGrow: 1, display: { xs: 'block', sm: 'none' } }}>
            Real Estate
          </Typography>

          <Box sx={{ display: { xs: 'none', sm: 'block' } }}>
            <Button color="inherit" data-testid="nav-properties" component={Link} to="/">
              Propiedades
            </Button>
            <Button color="inherit" data-testid="nav-create" component={Link} to="/create">
              Crear Propiedad
            </Button>
          </Box>

          <Box sx={{ display: { xs: 'block', sm: 'none' } }}>
            <IconButton color="inherit" onClick={handleMenuOpen}>
              <MenuIcon />
            </IconButton>
            <Menu
              anchorEl={anchorEl}
              open={Boolean(anchorEl)}
              onClose={handleMenuClose}
              anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
              transformOrigin={{ vertical: 'top', horizontal: 'right' }}
            >
              <MenuItem component={Link} to="/" onClick={handleMenuClose}>
                Propiedades
              </MenuItem>
              <MenuItem component={Link} to="/create" onClick={handleMenuClose}>
                Crear Propiedad
              </MenuItem>
            </Menu>
          </Box>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg">
        <Box mt={4}>
          <Routes>
            <Route path="/" element={<PropertiesPage />} />
            <Route path="/create" element={<CreatePage />} />
          </Routes>
        </Box>
      </Container>
    </BrowserRouter>
  );
}

export default App;
