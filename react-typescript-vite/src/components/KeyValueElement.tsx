import React, { useState } from 'react';
import { Box, Typography, IconButton, TextField } from '@mui/material';
import { Edit, Check, Close } from '@mui/icons-material';
import { PageElement } from './ElementRenderer';

interface KeyValueElementProps {
  element: PageElement;
  onClick: (event: React.MouseEvent<HTMLElement>, element: PageElement) => void;
}

interface KeyValueData {
  title: string;
  value: string;
}

const KeyValueElement: React.FC<KeyValueElementProps> = ({ element, onClick }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editData, setEditData] = useState<KeyValueData>(
    element.keyValueData || {
      title: 'Sample Title',
      value: 'Sample Value'
    }
  );

  const handleSave = () => {
    element.keyValueData = editData;
    element.value = `${editData.title}: ${editData.value}`;
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditData(element.keyValueData || {
      title: 'Sample Title',
      value: 'Sample Value'
    });
    setIsEditing(false);
  };

  const renderDisplayMode = () => (
    <Box 
      key={element.id} 
      onClick={(e) => onClick(e, element)} 
      style={element.props}
      sx={{ padding: "0.2cm 0", cursor: 'pointer' }}
    >
      <Typography variant="body1" component="span">
        <strong>{editData.title}:</strong> {editData.value}
      </Typography>
      <IconButton
        className='edit-icon'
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

  const renderEditMode = () => (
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
        label="Title"
        value={editData.title}
        onChange={(e) => setEditData(prev => ({ ...prev, title: e.target.value }))}
        sx={{ mb: 2 }}
      />
      
      <TextField
        fullWidth
        label="Value"
        value={editData.value}
        onChange={(e) => setEditData(prev => ({ ...prev, value: e.target.value }))}
        sx={{ mb: 2 }}
      />
      
      <Box sx={{ display: 'flex', gap: 1 }}>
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

  return isEditing ? renderEditMode() : renderDisplayMode();
};

export default KeyValueElement;
