import React, { useState } from 'react';
import { Box, Typography, IconButton, TextField, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import Grid from '@mui/material/Grid';
import { Edit, Check, Close, Add, Delete, UploadFile } from '@mui/icons-material';
import { PageElement } from './ElementRenderer';
import * as XLSX from 'xlsx';

interface GridElementProps {
  element: PageElement;
  onClick: (event: React.MouseEvent<HTMLElement>, element: PageElement) => void;
}

interface GridData {
  items: string[];
  columns: number;
}

const GridElement: React.FC<GridElementProps> = ({ element, onClick }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<GridData>(
    element.gridData || {
      items: ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5', 'Item 6'],
      columns: 3
    }
  );

  const handleSave = () => {
    element.gridData = editData;
    element.value = editData.items.join(', ');
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(element.gridData || {
      items: ['Item 1', 'Item 2', 'Item 3', 'Item 4', 'Item 5', 'Item 6'],
      columns: 3
    });
    setIsEditing(false);
  };

  const handleAddItem = () => {
    setEditData(prev => ({
      ...prev,
      items: [...prev.items, `Item ${prev.items.length + 1}`]
    }));
  };

  const handleDeleteItem = (index: number) => {
    setEditData(prev => ({
      ...prev,
      items: prev.items.filter((_, i) => i !== index)
    }));
  };

  const handleUpdateItem = (index: number, value: string) => {
    setEditData(prev => ({
      ...prev,
      items: prev.items.map((item, i) => i === index ? value : item)
    }));
  };

  const handleExcelUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = new Uint8Array(e.target?.result as ArrayBuffer);
          const workbook = XLSX.read(data, { type: 'array' });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];
          const jsonData = XLSX.utils.sheet_to_json(worksheet, { header: 1 });

          // Flatten the 2D array and filter out empty cells
          const flatItems = jsonData.flat().filter(cell => cell !== '' && cell !== null && cell !== undefined);
          
          setEditData(prev => ({
            ...prev,
            items: flatItems.map(item => String(item))
          }));
        } catch (error) {
          console.error('Error reading Excel file:', error);
          alert('Error parsing Excel file. Please check the format.');
        }
      };
      reader.readAsArrayBuffer(file);
    }
  };

  const triggerExcelUpload = () => {
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = '.xlsx, .xls';
    fileInput.onchange = handleExcelUpload as any;
    fileInput.click();
  };

  const renderDisplayMode = () => {
    const { items, columns } = editData;
    const columnWidth = 12 / columns;
    
    return (
      <Box 
        key={element.id} 
        onClick={(e) => onClick(e, element)} 
        style={element.props}
        sx={{ padding: "0.2cm 0", cursor: 'pointer' }}
      >
        <Grid container spacing={0}>
          {items.map((item, index) => (
            <Grid size={columnWidth} key={index}>
              <Box
                sx={{
                  padding: '0px 8px',
                  border: '1px solid #ddd',
                  borderRadius: 0,
                  backgroundColor: '#f9f9f9',
                  textAlign: 'center',
                  minHeight: '40px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  '& p':{
                    lineHeight: 1.2
                  }
                }}
              >
                <Typography variant="body2">{item}</Typography>
              </Box>
            </Grid>
          ))}
        </Grid>
        <IconButton
        className='edit-icon'
          size="small"
          onClick={(e) => {
            e.stopPropagation();
            setIsEditing(true);
          }}
          sx={{ mt: 1 }}
        >
          <Edit fontSize="small" />
        </IconButton>
      </Box>
    );
  };

  const renderEditMode = () => {
    return (
      <Box 
        sx={{ 
          p: 2, 
          border: '2px dashed #1976d2', 
          borderRadius: 1,
          backgroundColor: '#fafafa',
          margin: '0.2cm 0'
        }}
      >
        <FormControl fullWidth size="small" sx={{ mb: 2 }}>
          <InputLabel>Columns</InputLabel>
          <Select
            value={editData.columns}
            label="Columns"
            onChange={(e) => setEditData(prev => ({ ...prev, columns: e.target.value as number }))}
          >
            <MenuItem value={2}>2 Columns</MenuItem>
            <MenuItem value={3}>3 Columns</MenuItem>
            <MenuItem value={4}>4 Columns</MenuItem>
            <MenuItem value={5}>5 Columns</MenuItem>
          </Select>
        </FormControl>

        <Box sx={{ display: 'flex', gap: 1, mb: 2 }}>
          <IconButton
            color="primary"
            onClick={handleAddItem}
            size="small"
          >
            <Add />
            <Typography variant="body2" sx={{ ml: 0.5 }}>
              Add Item
            </Typography>
          </IconButton>

          <IconButton
            color="secondary"
            onClick={triggerExcelUpload}
            size="small"
          >
            <UploadFile />
            <Typography variant="body2" sx={{ ml: 0.5 }}>
              Upload Excel
            </Typography>
          </IconButton>
        </Box>

        <Grid container spacing={1}>
          {editData.items.map((item, index) => (
            <Grid size={12} key={index}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <TextField
                  fullWidth
                  size="small"
                  value={item}
                  onChange={(e) => handleUpdateItem(index, e.target.value)}
                  placeholder={`Item ${index + 1}`}
                />
                <IconButton
                  size="small"
                  color="error"
                  onClick={() => handleDeleteItem(index)}
                >
                  <Delete />
                </IconButton>
              </Box>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
          <IconButton
            color="success"
            onClick={handleSave}
            size="small"
          >
            <Check />
          </IconButton>
          
          <IconButton
            color="error"
            onClick={handleCancel}
            size="small"
          >
            <Close />
          </IconButton>
        </Box>
      </Box>
    );
  };

  return isEditing ? renderEditMode() : renderDisplayMode();
};

export default GridElement;
