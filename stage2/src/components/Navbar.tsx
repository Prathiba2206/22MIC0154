'use client';

import * as React from 'react';
import AppBar from '@mui/material/AppBar';
import Box from '@mui/material/Box';
import Toolbar from '@mui/material/Toolbar';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const pathname = usePathname();

  return (
    <Box sx={{ flexGrow: 1 }}>
      <AppBar position="static" color="primary">
        <Toolbar>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
            Campus Notifications
          </Typography>
          <Button 
            color="inherit" 
            component={Link} 
            href="/"
            sx={{ fontWeight: pathname === '/' ? 'bold' : 'normal', borderBottom: pathname === '/' ? '2px solid white' : 'none', borderRadius: 0 }}
          >
            All Notifications
          </Button>
          <Button 
            color="inherit" 
            component={Link} 
            href="/priority"
            sx={{ fontWeight: pathname === '/priority' ? 'bold' : 'normal', borderBottom: pathname === '/priority' ? '2px solid white' : 'none', borderRadius: 0, ml: 2 }}
          >
            Priority Inbox
          </Button>
        </Toolbar>
      </AppBar>
    </Box>
  );
}
