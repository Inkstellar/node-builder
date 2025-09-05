import React, { useState } from 'react';
import {
  Drawer,
  Box,
  Typography,
  IconButton,
  Divider,
  TextField,
  Button,
  List,
  ListItem,
  ListItemText,
  ListItemSecondaryAction,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
} from '@mui/material';
import { ChevronLeft, Delete, Edit, Add, Download, Upload } from '@mui/icons-material';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import { 
  addTypographyStyle, 
  updateTypographyStyle, 
  removeTypographyStyle, 
  importTypographyStyles,
  TypographyStyle 
} from '../store/typographySlice';

interface SidePanelProps {
  open: boolean;
  onClose: () => void;
}

const SidePanel: React.FC<SidePanelProps> = ({ open, onClose }) => {
  const dispatch = useAppDispatch();
  const { styles } = useAppSelector((state) => state.typography);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingStyle, setEditingStyle] = useState<TypographyStyle | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    variant: 'body1',
    fontSize: 16,
    fontWeight: 400,
    lineHeight: 1.5,
    margin: '',
    padding: '',
  });

  const handleOpenDialog = (style?: TypographyStyle) => {
    if (style) {
      setEditingStyle(style);
      setFormData({
        name: style.name,
        variant: style.variant,
        fontSize: style.fontSize,
        fontWeight: style.fontWeight,
        lineHeight: style.lineHeight || 1.5,
        margin: style.margin || '',
        padding: style.padding || '',
      });
    } else {
      setEditingStyle(null);
      setFormData({
        name: '',
        variant: 'body1',
        fontSize: 16,
        fontWeight: 400,
        lineHeight: 1.5,
        margin: '',
        padding: '',
      });
    }
    setDialogOpen(true);
  };

  const handleCloseDialog = () => {
    setDialogOpen(false);
    setEditingStyle(null);
  };

  const handleSaveStyle = () => {
    if (editingStyle) {
      dispatch(updateTypographyStyle({
        ...editingStyle,
        ...formData
      }));
    } else {
      dispatch(addTypographyStyle(formData));
    }
    handleCloseDialog();
  };

  const handleDeleteStyle = (id: string) => {
    dispatch(removeTypographyStyle(id));
  };

  const handleInputChange = (field: string, value: string | number) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleExportStyles = () => {
    const dataStr = JSON.stringify(styles, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    const exportFileDefaultName = 'typography-styles.json';
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
  };

  const handleImportStyles = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const importedStyles = JSON.parse(content) as TypographyStyle[];
        
        // Validate the imported data structure
        if (Array.isArray(importedStyles) && importedStyles.every(style => 
          style.id && style.name && style.variant && style.fontSize && style.fontWeight
        )) {
          dispatch(importTypographyStyles(importedStyles));
        } else {
          alert('Invalid typography styles file format');
        }
      } catch (error) {
        alert('Error parsing JSON file: ' + error);
      }
    };
    reader.readAsText(file);
    
    // Reset the file input
    event.target.value = '';
  };

  return (
    <>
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
          <Typography variant="h6">Typography Configuration</Typography>
          <IconButton onClick={onClose}>
            <ChevronLeft />
          </IconButton>
        </Box>
        <Divider />
        <Box sx={{ p: 2 }}>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => handleOpenDialog()}
            sx={{ mb: 2 }}
            fullWidth
          >
            Add New Style
          </Button>
          
          <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
            <Button
              variant="outlined"
              startIcon={<Download />}
              onClick={handleExportStyles}
              sx={{ flex: 1 }}
            >
              Export
            </Button>
            <Button
              variant="outlined"
              component="label"
              startIcon={<Upload />}
              sx={{ flex: 1 }}
            >
              Import
              <input
                type="file"
                hidden
                accept=".json"
                onChange={handleImportStyles}
              />
            </Button>
          </Box>
          
          <List>
            {styles.map((style) => (
              <ListItem key={style.id} divider>
                <ListItemText
                  primary={style.name}
                  secondary={`Variant: ${style.variant}, Size: ${style.fontSize}, Weight: ${style.fontWeight}`}
                />
                <ListItemSecondaryAction>
                  <IconButton
                    edge="end"
                    onClick={() => handleOpenDialog(style)}
                    sx={{ mr: 1 }}
                  >
                    <Edit />
                  </IconButton>
                  <IconButton
                    edge="end"
                    onClick={() => handleDeleteStyle(style.id)}
                  >
                    <Delete />
                  </IconButton>
                </ListItemSecondaryAction>
              </ListItem>
            ))}
          </List>
        </Box>
      </Drawer>

      <Dialog open={dialogOpen} onClose={handleCloseDialog} maxWidth="sm" fullWidth>
        <DialogTitle>
          {editingStyle ? 'Edit Typography Style' : 'Add New Typography Style'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2, display: 'flex', flexDirection: 'column', gap: 2 }}>
            <TextField
              label="Style Name"
              value={formData.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              fullWidth
            />
            <FormControl fullWidth>
              <InputLabel>Variant</InputLabel>
              <Select
                value={formData.variant}
                label="Variant"
                onChange={(e) => handleInputChange('variant', e.target.value)}
              >
                <MenuItem value="h1">H1</MenuItem>
                <MenuItem value="h2">H2</MenuItem>
                <MenuItem value="h3">H3</MenuItem>
                <MenuItem value="h4">H4</MenuItem>
                <MenuItem value="h5">H5</MenuItem>
                <MenuItem value="h6">H6</MenuItem>
                <MenuItem value="subtitle1">Subtitle 1</MenuItem>
                <MenuItem value="subtitle2">Subtitle 2</MenuItem>
                <MenuItem value="body1">Body 1</MenuItem>
                <MenuItem value="body2">Body 2</MenuItem>
                <MenuItem value="caption">Caption</MenuItem>
                <MenuItem value="button">Button</MenuItem>
                <MenuItem value="overline">Overline</MenuItem>
              </Select>
            </FormControl>
            <TextField
              label="Font Size"
              type="number"
              value={formData.fontSize}
              onChange={(e) => handleInputChange('fontSize', parseInt(e.target.value) || 16)}
              fullWidth
            />
            <TextField
              label="Font Weight"
              type="number"
              value={formData.fontWeight}
              onChange={(e) => handleInputChange('fontWeight', parseInt(e.target.value) || 400)}
              fullWidth
            />
            <TextField
              label="Line Height"
              type="number"
              value={formData.lineHeight}
              onChange={(e) => handleInputChange('lineHeight', parseFloat(e.target.value) || 1.5)}
              fullWidth
              inputProps={{ step: 0.1 }}
            />
            <TextField
              label="Margin"
              value={formData.margin}
              onChange={(e) => handleInputChange('margin', e.target.value)}
              fullWidth
              placeholder="e.g., 10px 20px"
            />
            <TextField
              label="Padding"
              value={formData.padding}
              onChange={(e) => handleInputChange('padding', e.target.value)}
              fullWidth
              placeholder="e.g., 5px 10px"
            />
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCloseDialog}>Cancel</Button>
          <Button onClick={handleSaveStyle} variant="contained">
            {editingStyle ? 'Update' : 'Add'} Style
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
};

export default SidePanel;
