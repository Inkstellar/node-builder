import React from 'react';
import { Popover, Box, Typography } from '@mui/material';
import { getElementDefinitions, ElementType } from '../types/elements';
import { useAppSelector } from '../store/hooks';

interface ElementPopoverProps {
  anchorEl: HTMLElement | null;
  onClose: () => void;
  onSelect: (elementType: ElementType) => void;
  open: boolean;
}

const ElementPopover: React.FC<ElementPopoverProps> = ({
  anchorEl,
  onClose,
  onSelect,
  open,
}) => {
  const typographyStyles = useAppSelector(state => state.typography.styles);
  const elementDefinitions = getElementDefinitions(typographyStyles);

  return (
    <Popover
      open={open}
      anchorEl={anchorEl}
      onClose={onClose}
      anchorOrigin={{
        vertical: 'bottom',
        horizontal: 'center',
      }}
      transformOrigin={{
        vertical: 'top',
        horizontal: 'center',
      }}
    >
      <Box sx={{ p: 2, width: 300 }}>
        <Box
          sx={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 2,
          }}
        >
          {elementDefinitions.map((item) => (
            <Box
              key={item.type}
              onClick={() => onSelect(item.type)}
              sx={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                cursor: 'pointer',
              }}
            >
              {item.icon}
              <Typography variant="caption">{item.name}</Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </Popover>
  );
};

export default ElementPopover;
