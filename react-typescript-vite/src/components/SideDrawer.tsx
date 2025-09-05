import React from 'react';
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Divider,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
} from '@mui/material';
import { ChevronLeft } from '@mui/icons-material';
import { getElementDefinitions } from '../types/elements';
import { useAppSelector } from '../store/hooks';

interface SideDrawerProps {
  open: boolean;
  onClose: () => void;
  onElementSelect: (elementType: string) => void;
}

const SideDrawer: React.FC<SideDrawerProps> = ({ open, onClose, onElementSelect }) => {
  const typographyStyles = useAppSelector(state => state.typography.styles);
  // Use dynamic element definitions based on typography styles
  const elementDefinitions = getElementDefinitions(typographyStyles);
  const elementTypes = elementDefinitions.map(def => ({
    type: def.type,
    label: def.label,
    icon: def.icon,
  }));

  return (
    <Drawer
      anchor="right"
      open={open}
      onClose={onClose}
      sx={{
        '& .MuiDrawer-paper': {
          width: 400,
          boxSizing: 'border-box',
          top: 64,
          height: 'calc( 100% - 64px )',
        },
      }}
      variant="persistent"
    >
      <Box sx={{ display: 'flex', alignItems: 'center', p: 2, justifyContent: 'space-between' }}>
        <Typography variant="h6">Add Elements</Typography>
        <IconButton onClick={onClose}>
          <ChevronLeft />
        </IconButton>
      </Box>
      <Divider />
      <List>
        {elementTypes.map((item) => (
          <ListItem key={item.type} disablePadding>
            <ListItemButton onClick={() => onElementSelect(item.type)}>
              <ListItemIcon>
                {item.icon}
              </ListItemIcon>
              <ListItemText primary={item.label} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
};

export default SideDrawer;
