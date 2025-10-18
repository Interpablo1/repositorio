import React from 'react';
import { AppBar, Toolbar, Box, Button, Typography } from '@mui/material';
import { Link } from 'react-scroll';

function Navbar() {
  return (
    <AppBar position="fixed" color="transparent" elevation={0}>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        {/* Logo */}
        <Typography variant="h6" sx={{ fontWeight: 'bold', color: '#64ffda' }}>
          P
        </Typography>

        {/* Menú con scroll */}
        <Box>
          {[
            { name: 'Sobre mí', id: 'about' },
            { name: 'Experiencia', id: 'experience' },
            { name: 'Proyectos', id: 'projects' },
            { name: 'Contacto', id: 'contact' },
          ].map((item, index) => (
            <Button
              key={index}
              component={Link}
              to={item.id}
              smooth={true}
              duration={500}
              sx={{ color: '#ccd6f6', textTransform: 'none', mx: 1 }}
            >
              {`${(index + 1).toString().padStart(2, '0')}. ${item.name}`}
            </Button>
          ))}
          <Button
            variant="outlined"
            sx={{
              borderColor: '#64ffda',
              color: '#64ffda',
              textTransform: 'none',
              ml: 2,
            }}
          >
            Currículum
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
