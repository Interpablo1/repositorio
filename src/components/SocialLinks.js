import React from 'react';
import { Box, IconButton } from '@mui/material';
import { GitHub, LinkedIn, Twitter, Instagram } from '@mui/icons-material';

function SocialLinks() {
  return (
    <Box
      sx={{
        position: 'fixed',
        left: 20,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
      }}
    >
      <IconButton href="#" target="_blank" sx={{ color: '#ccd6f6' }}>
        <GitHub />
      </IconButton>
      <IconButton href="#" target="_blank" sx={{ color: '#ccd6f6' }}>
        <Instagram />
      </IconButton>
      <IconButton href="#" target="_blank" sx={{ color: '#ccd6f6' }}>
        <Twitter />
      </IconButton>
      <IconButton href="#" target="_blank" sx={{ color: '#ccd6f6' }}>
        <LinkedIn />
      </IconButton>
      <Box sx={{ width: 1, height: '100px', borderLeft: '2px solid #ccd6f6', mt: 2 }} />
    </Box>
  );
}

export default SocialLinks;
