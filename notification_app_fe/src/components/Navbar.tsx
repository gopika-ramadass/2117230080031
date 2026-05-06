'use client';

import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <AppBar position="sticky" sx={{ bgcolor: '#ffffff', color: '#1976d2', boxShadow: 1 }}>
      <Container maxWidth="lg">
        <Toolbar disableGutters>
          <Typography
            variant="h6"
            noWrap
            component="div"
            sx={{ flexGrow: 1, fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: 1 }}
          >
            AFFORDMED Notifications
          </Typography>
          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button 
              component={Link} 
              href="/" 
              color={pathname === '/' ? 'primary' : 'inherit'}
              sx={{ fontWeight: pathname === '/' ? 'bold' : 'normal' }}
            >
              All
            </Button>
            <Button 
              component={Link} 
              href="/priority" 
              color={pathname === '/priority' ? 'primary' : 'inherit'}
              sx={{ fontWeight: pathname === '/priority' ? 'bold' : 'normal' }}
            >
              Priority Inbox
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
