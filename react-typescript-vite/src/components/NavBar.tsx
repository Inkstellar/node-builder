import React from 'react';
import { AppBar, Toolbar, Button, Box } from '@mui/material';
import { Link } from 'react-router-dom';

interface NavBarProps {
  customActions?: React.ReactNode;
}

const NavBar: React.FC<NavBarProps> = ({ customActions }) => {
  return (
    <AppBar position="fixed" color="primary">
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <Box sx={{ display: 'flex', gap: 2 }}>
          <Button component={Link} to="/" color="inherit">
            Home
          </Button>
          <Button component={Link} to="/editor" color="inherit">
            Editor
          </Button>
        </Box>
        <Box>{customActions}</Box>
      </Toolbar>
    </AppBar>
  );
};

export default NavBar;
