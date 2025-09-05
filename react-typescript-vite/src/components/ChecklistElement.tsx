import React, { useState } from 'react';
import { Box, Typography, IconButton, TextField, MenuItem, Select, FormControl, InputLabel } from '@mui/material';
import { Check, Close, Add, Delete, Edit, CheckBox, CheckBoxOutlineBlank, RadioButtonChecked, RadioButtonUnchecked, Circle, CircleOutlined } from '@mui/icons-material';
import { PageElement } from './ElementRenderer';

interface ChecklistElementProps {
  element: PageElement;
  onClick: (event: React.MouseEvent<HTMLElement>, element: PageElement) => void;
}

interface ChecklistItem {
  id: number;
  text: string;
  checked: boolean;
}

interface ChecklistData {
  title: string;
  items: ChecklistItem[];
  checkedIcon: string;
  uncheckedIcon: string;
}

const iconOptions = [
  { value: 'check', label: 'Check Mark', component: Check },
  { value: 'close', label: 'Cross Mark', component: Close },
  { value: 'checkbox', label: 'Checkbox', component: CheckBox },
  { value: 'checkbox-outline', label: 'Checkbox Outline', component: CheckBoxOutlineBlank },
  { value: 'radio', label: 'Radio Button', component: RadioButtonChecked },
  { value: 'radio-outline', label: 'Radio Outline', component: RadioButtonUnchecked },
  { value: 'circle', label: 'Circle', component: Circle },
  { value: 'circle-outline', label: 'Circle Outline', component: CircleOutlined },
];

const ChecklistElement: React.FC<ChecklistElementProps> = ({ element, onClick }) => {
  const [isEditing, setIsEditing] = useState(false);
  const defaultData: ChecklistData = {
    title: 'Checklist Title',
    items: [
      { id: 1, text: 'Item 1', checked: true },
      { id: 2, text: 'Item 2', checked: false },
      { id: 3, text: 'Item 3', checked: true }
    ],
    checkedIcon: 'check',
    uncheckedIcon: 'close'
  };

  const [editData, setEditData] = useState<ChecklistData>(() => {
    if (element.checklistData) {
      return {
        ...defaultData,
        ...element.checklistData,
        items: element.checklistData.items || defaultData.items
      };
    }
    return defaultData;
  });

  const handleAddItem = () => {
    const newItem: ChecklistItem = {
      id: Date.now(),
      text: 'New Item',
      checked: false
    };
    setEditData(prev => ({
      ...prev,
      items: [...prev.items, newItem]
    }));
  };

  const handleDeleteItem = (id: number) => {
    setEditData(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id)
    }));
  };

  const handleToggleItem = (id: number) => {
    setEditData(prev => ({
      ...prev,
      items: prev.items.map(item =>
        item.id === id ? { ...item, checked: !item.checked } : item
      )
    }));
  };

  const handleUpdateItemText = (id: number, text: string) => {
    setEditData(prev => ({
      ...prev,
      items: prev.items.map(item =>
        item.id === id ? { ...item, text } : item
      )
    }));
  };

  const handleSave = () => {
    element.checklistData = editData;
    element.value = `${editData.title}: ${editData.items.map(item => `${item.checked ? '✔' : '✘'} ${item.text}`).join(', ')}`;
    setIsEditing(false);
  };

  const handleCancel = () => {
    if (element.checklistData) {
      setEditData({
        ...defaultData,
        ...element.checklistData,
        items: element.checklistData.items || defaultData.items
      });
    } else {
      setEditData(defaultData);
    }
    setIsEditing(false);
  };

  const getIconComponent = (iconName: string) => {
    const option = iconOptions.find(opt => opt.value === iconName);
    return option ? option.component : Check;
  };

  const renderDisplayMode = () => {
    const CheckedIcon = getIconComponent(editData.checkedIcon);
    const UncheckedIcon = getIconComponent(editData.uncheckedIcon);
    
    return (
      <Box 
        key={element.id} 
        onClick={(e) => onClick(e, element)} 
        style={element.props}
        sx={{ padding: "0.2cm 0", cursor: 'pointer' }}
      >
        <Typography variant="body1" component="span">
          <strong>{editData.title}:</strong>
          {' '}
          {editData.items.map((item, index) => (
            <span key={item.id}>
              {item.checked ? (
                <CheckedIcon sx={{ fontSize: 16, verticalAlign: 'middle', mx: 0.5, color: 'success.main' }} />
              ) : (
                <UncheckedIcon sx={{ fontSize: 16, verticalAlign: 'middle', mx: 0.5, color: 'error.main' }} />
              )}
              {item.text}
              {index < editData.items.length - 1 ? ', ' : ''}
            </span>
          ))}
        </Typography>
        <IconButton
        className="edit-icon" 
          size="small"
          onClick={(e) => {
            e.stopPropagation();
            setIsEditing(true);
          }}
          sx={{ ml: 1, verticalAlign: 'middle' }}
        >
          <Edit fontSize="small" />
        </IconButton>
      </Box>
    );
  };

  const renderEditMode = () => {
    const CheckedIcon = getIconComponent(editData.checkedIcon);
    const UncheckedIcon = getIconComponent(editData.uncheckedIcon);
    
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
        <TextField
          fullWidth
          label="Checklist Title"
          value={editData.title}
          onChange={(e) => setEditData(prev => ({ ...prev, title: e.target.value }))}
          sx={{ mb: 2 }}
        />
        
        <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
          <FormControl fullWidth size="small">
            <InputLabel>Checked Icon</InputLabel>
            <Select
              value={editData.checkedIcon}
              label="Checked Icon"
              onChange={(e) => setEditData(prev => ({ ...prev, checkedIcon: e.target.value }))}
            >
              {iconOptions.map(option => (
                <MenuItem key={option.value} value={option.value}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <option.component sx={{ fontSize: 16 }} />
                    {option.label}
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          
          <FormControl fullWidth size="small">
            <InputLabel>Unchecked Icon</InputLabel>
            <Select
              value={editData.uncheckedIcon}
              label="Unchecked Icon"
              onChange={(e) => setEditData(prev => ({ ...prev, uncheckedIcon: e.target.value }))}
            >
              {iconOptions.map(option => (
                <MenuItem key={option.value} value={option.value}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                    <option.component sx={{ fontSize: 16 }} />
                    {option.label}
                  </Box>
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        </Box>
        
        {editData.items.map((item) => (
          <Box key={item.id} sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 1 }}>
            <IconButton
              size="small"
              onClick={() => handleToggleItem(item.id)}
              color={item.checked ? 'success' : 'default'}
            >
              {item.checked ? <CheckedIcon /> : <UncheckedIcon />}
            </IconButton>
            
            <TextField
              fullWidth
              size="small"
              value={item.text}
              onChange={(e) => handleUpdateItemText(item.id, e.target.value)}
              placeholder="Item text"
            />
            
            <IconButton
              size="small"
              color="error"
              onClick={() => handleDeleteItem(item.id)}
            >
              <Delete />
            </IconButton>
          </Box>
        ))}
        
        <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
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

export default ChecklistElement;
