import React from 'react';
import { Box, IconButton } from '@mui/material';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import ContentCopyIcon from '@mui/icons-material/ContentCopy';
import CloudUploadIcon from '@mui/icons-material/CloudUpload';

interface ElementMenuProps {
  onDelete: () => void;
  onEdit: (value: string) => void;
  onDuplicate: (value: string) => void;
  onUpload: (file: File) => void;
  elementType?: string;
  currentValue?: string;
}

const ElementMenu: React.FC<ElementMenuProps> = ({ onDelete, onEdit, onDuplicate, onUpload, elementType, currentValue = '' }) => {
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  
  const handleDelete = (event: React.MouseEvent) => {
    event.stopPropagation();
    onDelete();
  };

  const handleUploadClick = (event: React.MouseEvent) => {
    event.stopPropagation();
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onUpload(file);
    }
    // Reset the file input
    event.target.value = '';
  };

  return (
    <>
      <Box
        onClick={(e) => e.stopPropagation()}
        sx={{
          position: 'absolute',
          top: '-2.5rem',
          right: 0,
          backgroundColor: 'white',
          borderRadius: '4px',
          boxShadow: 1,
          display: 'flex',
          gap: '0.5rem',
          padding: '0.25rem',
          zIndex: 1400, // Higher than Material-UI Popover (1300)
        }}
      >
        {(elementType === 'table' || elementType === 'chart') && (
          <IconButton size="small" onClick={handleUploadClick}>
            <CloudUploadIcon fontSize="small" />
          </IconButton>
        )}
        <IconButton size="small" onClick={(e) => {
          e.stopPropagation();
          onDuplicate(currentValue);
        }}>
          <ContentCopyIcon fontSize="small" />
        </IconButton>
        <IconButton size="small" onClick={(e) => {
          e.stopPropagation();
          onEdit(currentValue);
        }}>
          <EditIcon fontSize="small" />
        </IconButton>
        <IconButton size="small" onClick={handleDelete}>
          <DeleteIcon fontSize="small" />
        </IconButton>
      </Box>
      <input
        type="file"
        ref={fileInputRef}
        style={{ display: 'none' }}
        accept=".xlsx,.json"
        onChange={handleFileChange}
      />
    </>
  );
};

export default ElementMenu;
