import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Box,
  Typography,
} from '@mui/material';

import { ElementType } from '../types/elements';

export interface TypographySettings {
  variant: string;
  fontSize: number;
  fontWeight?: number;
  lineHeight?: number;
  margin?: string;
  padding?: string;
}

interface EditDialogProps {
  open: boolean;
  onClose: () => void;
  onSave: (newValue: string, typography?: TypographySettings) => void;
  currentValue: string;
  title?: string;
  elementType?: ElementType;
  currentTypography?: TypographySettings;
}

const EditDialog: React.FC<EditDialogProps> = ({
  open,
  onClose,
  onSave,
  currentValue,
  title = 'Edit Text',
  elementType,
  currentTypography,
}) => {
  const [value, setValue] = useState(currentValue);
  const [typography, setTypography] = useState<TypographySettings>(
    currentTypography || {
      variant: elementType === 'heading' ? 'h1' : 'body1',
      fontSize: elementType === 'heading' ? 24 : 16,
      fontWeight: elementType === 'heading' ? 600 : 400,
    }
  );

  useEffect(() => {
    setValue(currentValue);
    setTypography(
      currentTypography || {
        variant: elementType === 'heading' ? 'h1' : 'body1',
        fontSize: elementType === 'heading' ? 24 : 16,
        fontWeight: elementType === 'heading' ? 600 : 400,
      }
    );
  }, [currentValue, currentTypography, elementType]);

  const handleSave = () => {
    onSave(value, typography);
    onClose();
  };

  const handleCancel = () => {
    setValue(currentValue);
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleCancel} maxWidth="sm" fullWidth>
      <DialogTitle>{title}</DialogTitle>
      <DialogContent>
        <TextField
          autoFocus
          margin="dense"
          label="Text"
          type="text"
          fullWidth
          variant="outlined"
          value={value}
          multiline
          minRows={4}
          onChange={(e) => setValue(e.target.value)}
          onKeyPress={(e) => {
            if (e.key === 'Enter') {
              handleSave();
            }
          }}
        />

        {(elementType === 'heading' || elementType === 'text') && (
          <Box sx={{ mt: 2 }}>
            <Typography variant="subtitle2" gutterBottom>
              Typography Settings
            </Typography>

            <FormControl fullWidth margin="dense">
              <InputLabel>Variant</InputLabel>
              <Select
                value={typography.variant}
                label="Variant"
                onChange={(e) => setTypography(prev => ({ ...prev, variant: e.target.value }))}
              >
                {elementType === 'heading' && (
                  <>
                    <MenuItem value="h1">H1</MenuItem>
                    <MenuItem value="h2">H2</MenuItem>
                    <MenuItem value="h3">H3</MenuItem>
                  </>
                )}
                {elementType === 'text' && (
                  <>
                    <MenuItem value="body1">Regular</MenuItem>
                    <MenuItem value="body2">Small</MenuItem>
                  </>
                )}
              </Select>
            </FormControl>

            <TextField
              margin="dense"
              label="Font Size (px)"
              type="number"
              fullWidth
              variant="outlined"
              value={typography.fontSize}
              onChange={(e) => setTypography(prev => ({ ...prev, fontSize: parseInt(e.target.value) || 16 }))}
              inputProps={{ min: 8, max: 72 }}
            />
            <TextField
              margin="dense"
              label="Font Weight"
              type="number"
              fullWidth
              variant="outlined"
              value={typography.fontWeight || (elementType === 'heading' ? 600 : 400)}
              onChange={(e) => setTypography(prev => ({ ...prev, fontWeight: parseInt(e.target.value) || (elementType === 'heading' ? 600 : 400) }))}
              inputProps={{ min: 100, max: 900, step: 100 }}
            />
          </Box>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={handleCancel}>Cancel</Button>
        <Button onClick={handleSave} variant="contained" color="primary">
          Submit
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default EditDialog;
