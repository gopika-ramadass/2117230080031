'use client';

import React from 'react';
import { AppBar, Toolbar, Typography, Button, Box, Container } from '@mui/material';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <AppBar 
      component="header" 
      position="sticky" 
      sx={{ 
        bgcolor: '#ffffff', 
        color: '#000000', 
        boxShadow: 'none',
        borderBottom: '1px solid #e6e6e6' 
      }}
    >
      <Container maxWidth="lg">
        <Toolbar disableGutters component="nav" aria-label="Main Navigation" sx={{ height: '54px', minHeight: '54px' }}>
          <Typography
            variant="h6"
            noWrap
            component="h1"
            sx={{ 
              flexGrow: 1, 
              fontWeight: 600, 
              display: 'flex', 
              alignItems: 'center', 
              gap: 1,
              fontSize: '18px',
              color: '#000000'
            }}
          >
            AFFORDMED
          </Typography>
          <Box sx={{ display: 'flex', gap: { xs: 1, sm: 3 } }}>
            <Button 
              component={Link} 
              href="/" 
              aria-current={pathname === '/' ? 'page' : undefined}
              sx={{ 
                fontWeight: 700,
                color: pathname === '/' ? 'primary.main' : 'text.secondary',
                '&:hover': { bgcolor: 'rgba(25, 118, 210, 0.04)' }
              }}
            >
              All
            </Button>
            <Button 
              component={Link} 
              href="/priority" 
              aria-current={pathname === '/priority' ? 'page' : undefined}
              sx={{ 
                fontWeight: 700,
                color: pathname === '/priority' ? 'primary.main' : 'text.secondary',
                '&:hover': { bgcolor: 'rgba(25, 118, 210, 0.04)' }
              }}
            >
              Priority
            </Button>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
