import React from 'react';
import { Box, Typography, Button } from '@mui/material';
import { motion } from 'framer-motion';

function Hero() {
  return (
    <Box
      component={motion.div}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 1 }}
      sx={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        maxWidth: '800px',
        mx: 'auto',
        px: 2,
      }}
    >
      <Typography variant="body1" sx={{ color: '#64ffda', mb: 2 }}>
        Hola, mi nombre es
      </Typography>
      <Typography variant="h2" sx={{ fontWeight: 'bold', color: '#ccd6f6' }}>
        Pablo Interiano.
      </Typography>
      <Typography
        variant="h2"
        sx={{ fontWeight: 'bold', color: '#8892b0', mb: 2 }}
      >
        Construyo soluciones para la web.
      </Typography>
      <Typography variant="body1" sx={{ color: '#8892b0', mb: 4 }}>
        Soy un ingeniero de software especializado en crear experiencias digitales excepcionales. Actualmente me enfoco en desarrollar soluciones modernas con React & Node.js.
      </Typography>
      <Button
        variant="outlined"
        sx={{
          borderColor: '#64ffda',
          color: '#64ffda',
          textTransform: 'none',
          width: 'fit-content',
        }}
      >
        ¡Mira mis proyectos!
      </Button>
    </Box>
  );
}

export default Hero;
