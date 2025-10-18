import React from 'react';
import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import SocialLinks from '../components/SocialLinks';
import EmailBar from '../components/EmailBar';
import { Box, Typography } from '@mui/material';

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <SocialLinks />
      <EmailBar />

      {/* SECCIONES */}
      <Box id="about" sx={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', px: 3 }}>
        <Typography variant="h4" color="primary">Sobre mí</Typography>
        <Typography variant="body1" sx={{ color: '#8892b0', mt: 2, maxWidth: '600px' }}>
          Me gusta el mundo de la tecnología.
        </Typography>
      </Box>

      <Box id="experience" sx={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', px: 3 }}>
        <Typography variant="h4" color="primary">Experiencia</Typography>
        <Typography variant="body1" sx={{ color: '#8892b0', mt: 2, maxWidth: '600px' }}>
          Tengo experiencia en QA y Front-End.
        </Typography>
      </Box>

      <Box id="projects" sx={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', px: 3 }}>
        <Typography variant="h4" color="primary">Proyectos</Typography>
        <Typography variant="body1" sx={{ color: '#8892b0', mt: 2, maxWidth: '600px' }}>
          Actualmente estoy en proceso de nuevos proyectos.
        </Typography>
      </Box>

      <Box id="tasks" sx={{ minHeight: '100vh', display: 'flex', justifyContent: 'center', alignItems: 'center', textAlign: 'center', px: 3 }}>
        <Typography variant="h4" color="primary">Mis Tareas</Typography>
        <Typography variant="body1" sx={{ color: '#8892b0', mt: 2, maxWidth: '600px' }}>
          Aquí van mis tareas pendientes y objetivos.
        </Typography>
      </Box>

      <Box id="contact" sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', textAlign: 'center', px: 3 }}>
        <Typography variant="h4" color="primary">Contacto</Typography>
        <Typography variant="body1" sx={{ color: '#8892b0', mt: 2 }}>
          Nombre: <strong>Pablo José Interiano Ramos</strong>
        </Typography>
        <Typography variant="body1" sx={{ color: '#8892b0', mt: 1 }}>
          Teléfono: <strong>47664202</strong>
        </Typography>
      </Box>
    </>
  );
}

export default Home;
