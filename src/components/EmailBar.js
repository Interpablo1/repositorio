import React from 'react';
import { Box, Typography } from '@mui/material';

function EmailBar() {
  return (
    <Box
      sx={{
        position: 'fixed',
        right: 20,
        bottom: 0,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        gap: 2,
      }}
    >
      <Typography
        sx={{
          writingMode: 'vertical-rl',
          transform: 'rotate(180deg)',
          color: '#ccd6f6',
          fontSize: '14px',
          letterSpacing: 1,
        }}
      >
        pablo.interiano@email.com
      </Typography>
      <Box sx={{ width: 1, height: '100px', borderLeft: '2px solid #ccd6f6', mt: 2 }} />
    </Box>
  );
}

export default EmailBar;
