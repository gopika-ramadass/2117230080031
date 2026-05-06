import React from 'react';
import { Container, Typography, Box, Paper } from '@mui/material';

export default function Home() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ my: 4 }}>
        <Typography variant="h4" component="h1" gutterBottom align="center" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
          Campus Notifications
        </Typography>
        <Paper elevation={3} sx={{ p: 4, borderRadius: 2, textAlign: 'center' }}>
          <Typography variant="body1" color="text.secondary">
            Frontend Foundation Setup Complete.
          </Typography>
          <Typography variant="body2" sx={{ mt: 2 }}>
            Next.js + Material UI are now initialized.
          </Typography>
        </Paper>
      </Box>
    </Container>
  );
}
