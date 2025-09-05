import React, { useState, useRef, useEffect, useCallback } from 'react';
import {
  Paper,
  Box,
  styled,
  Button,
} from '@mui/material';
import AddCircleOutlineIcon from '@mui/icons-material/AddCircleOutline';
import PrintIcon from '@mui/icons-material/Print';
import DownloadIcon from '@mui/icons-material/Download';
import * as XLSX from 'xlsx';
import NavBar from './NavBar';
import ElementPopover from './ElementPopover';
import ElementMenu from './ElementMenu';
import SideDrawer from './SideDrawer';
import SidePanel from './SidePanel';
import EditDialog, { TypographySettings } from './EditDialog';
import ElementRenderer, { PageElement } from './ElementRenderer';
import { ElementType, getElementDefinition } from '../types/elements';
import { useAppSelector } from '../store/hooks';
import { printElementContent, downloadElementContent } from '../utils/printUtils';

// A4 dimensions in pixels (assuming 96 DPI)
const A4_WIDTH = '210mm';
const A4_HEIGHT = '297mm';

const StyledPaper = styled(Paper)(({ theme }) => ({
  width: A4_WIDTH,
  minHeight: A4_HEIGHT,
  backgroundColor: '#ffffff',
  padding: theme.spacing(4),
  margin: theme.spacing(4),
  position: 'relative',
}));

const PageContainer = styled(Box)({
  minHeight: '100vh',
  backgroundColor: '#f5f5f5',
  display: 'flex',
  justifyContent: 'start',
  alignItems: 'flex-start',
  padding: '2rem 2rem 2rem 0',
  marginTop: '2rem'
});

const NewPage = () => {
  const typographyStyles = useAppSelector(state => state.typography.styles);
  const [elements, setElements] = useState<PageElement[]>([
    { 
      id: 1, 
      type: 'h1', 
      value: 'A4 Page Content',
      typography: {
        variant: 'h1',
        fontSize: 24,
        fontWeight: 600
      }
    },
    {
      id: 2,
      type: 'body1',
      value: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',
      typography: {
        variant: 'body1',
        fontSize: 16,
        fontWeight: 400
      }
    },
  ]);
  const [selectedElement, setSelectedElement] = useState<PageElement | null>(
    null
  );
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [popoverAnchorEl, setPopoverAnchorEl] = useState<HTMLElement | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [sidePanelOpen, setSidePanelOpen] = useState(false);
  const [editDialogOpen, setEditDialogOpen] = useState(false);
  const [editingElement, setEditingElement] = useState<PageElement | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const selectionBoxRef = useRef<HTMLDivElement>(null);

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen);
  };

  const toggleSidePanel = () => {
    setSidePanelOpen(!sidePanelOpen);
  };

  const handleClick = (
    event: React.MouseEvent<HTMLElement>,
    element: PageElement
  ) => {
    event.stopPropagation();
    if (selectedElement?.id === element.id) {
      setAnchorEl(null);
      setSelectedElement(null);
    } else {
      setAnchorEl(event.currentTarget);
      setSelectedElement(element);
    }
  };

  const handleAddIconClick = (event: React.MouseEvent<HTMLDivElement>) => {
    setPopoverAnchorEl(event.currentTarget);
  };

  const handlePopoverClose = () => {
    setPopoverAnchorEl(null);
  };

  const handleElementMenuClose = useCallback(() => {
    setAnchorEl(null);
    setSelectedElement(null);
  }, []);

  const handleAddElement = (elementType: ElementType) => {
    let newElement: PageElement;
    
    // Get element definition with typography styles
    const elementDef = getElementDefinition(elementType, typographyStyles);
    
    // Handle static element types
    if (elementType === 'divider') {
      newElement = { id: Date.now(), type: 'divider', value: '' };
    } else if (elementType === 'spacer') {
      newElement = {
        id: Date.now(),
        type: 'spacer',
        value: '',
        props: { height: 50 },
      };
    } else if (elementType === 'add-page') {
      newElement = { id: Date.now(), type: 'add-page', value: '' };
    }
    else if (elementType === 'table') {
      newElement = {
        id: Date.now(),
        type: 'table',
        value: 'Table',
        tableData: [['Header 1', 'Header 2'], ['Data 1', 'Data 2']] // Default table data
      };
    } else if (elementType === 'chart') {
      newElement = {
        id: Date.now(),
        type: 'chart',
        value: 'Chart',
        chartData: {
          title: {
            text: 'Sample Chart'
          },
          series: [{
            type: 'line',
            data: [1, 2, 3, 4, 5],
            name: 'Sample Data'
          }],
          xAxis: {
            categories: ['Jan', 'Feb', 'Mar', 'Apr', 'May']
          },
          yAxis: {
            title: {
              text: 'Values'
            }
          }
        }
      };
    } else if (elementType === 'checklist') {
      newElement = {
        id: Date.now(),
        type: 'checklist',
        value: 'Checklist: ✔ Item 1, ✘ Item 2, ✔ Item 3',
        checklistData: {
          title: 'Checklist Title',
          items: [
            { id: 1, text: 'Item 1', checked: true },
            { id: 2, text: 'Item 2', checked: false },
            { id: 3, text: 'Item 3', checked: true }
          ],
          checkedIcon: 'check',
          uncheckedIcon: 'close'
        }
      };
    } else if (elementType === 'key-value') {
      newElement = {
        id: Date.now(),
        type: 'key-value',
        value: 'Sample Title: Sample Value',
        keyValueData: {
          title: 'Sample Title',
          value: 'Sample Value'
        }
      };
    } else {
      // Handle dynamic typography elements
      // Find the typography style that matches the element type (variant)
      const typographyStyle = typographyStyles.find(style => style.variant === elementType);
      
      newElement = {
        id: Date.now(),
        type: elementType,
        value: elementDef ? `New ${elementDef.label}` : 'New Element',
        typography: typographyStyle ? {
          variant: typographyStyle.variant,
          fontSize: typographyStyle.fontSize,
          fontWeight: typographyStyle.fontWeight
        } : {
          variant: elementType,
          fontSize: 16,
          fontWeight: 400
        }
      };
    }

    if (selectedElement) {
      // Find the index of the selected element and insert after it
      const selectedIndex = elements.findIndex(el => el.id === selectedElement.id);
      if (selectedIndex !== -1) {
        const newElements = [...elements];
        newElements.splice(selectedIndex + 1, 0, newElement);
        setElements(newElements);
      } else {
        setElements([...elements, newElement]);
      }
    } else {
      setElements([...elements, newElement]);
    }
    
    handlePopoverClose();
    handleElementMenuClose();
  };

  const handleDeleteElement = () => {
    if (selectedElement) {
      setElements(elements.filter((el) => el.id !== selectedElement.id));
      handlePopoverClose();
    }
  };

  const handleDuplicateElement = (value: string) => {
    if (selectedElement) {
      const duplicatedElement = {
        ...selectedElement,
        id: Date.now(),
        value: value || selectedElement.value,
      };
      
      // Find the index of the selected element and insert after it
      const selectedIndex = elements.findIndex(el => el.id === selectedElement.id);
      if (selectedIndex !== -1) {
        const newElements = [...elements];
        newElements.splice(selectedIndex + 1, 0, duplicatedElement);
        setElements(newElements);
      } else {
        setElements([...elements, duplicatedElement]);
      }
      
      handlePopoverClose();
    }
  };

  const handleSave = () => {
    const data = elements.map((element) => ({
      'Element Type': element.type,
      'Element Value': element.value,
    }));
    const worksheet = XLSX.utils.json_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Page Elements');
    XLSX.writeFile(workbook, 'page-elements.xlsx');
  };

  const handleUpload = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const data = new Uint8Array(e.target?.result as ArrayBuffer);
          const workbook = XLSX.read(data, { type: 'array' });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];
          const rows = XLSX.utils.sheet_to_json<string[]>(worksheet, {
            header: 1,
            range: 1,
          });

          const newElements: PageElement[] = rows
            .filter(
              (row: any): row is [string, string] =>
                Array.isArray(row) &&
                row.length >= 2 &&
                typeof row[0] === 'string' &&
                typeof row[1] === 'string'
            )
            .map((row: [string, string], index: number) => ({
              id: Date.now() + index,
              type: row[0].toLowerCase() as ElementType,
              value: row[1],
            }));

          if (newElements.length > 0) {
            setElements(newElements);
          } else {
            console.error(
              'Could not parse any elements from the uploaded file. Please check the format.'
            );
          }
        } catch (error) {
          console.error('Error reading or parsing the XLSX file:', error);
        }
      };
      reader.onerror = (error) => {
        console.error('Error reading the file:', error);
      };
      reader.readAsArrayBuffer(file);
    }
  };

  const handleDrawerElementSelect = (elementType: string) => {
    handleAddElement(elementType as ElementType);
  };

  const handleEditElement = (value: string) => {
    if (selectedElement) {
      setEditingElement({ ...selectedElement, value });
      setEditDialogOpen(true);
    }
  };

  const handleSaveEdit = (newValue: string, typography?: TypographySettings) => {
    if (editingElement) {
      setElements(elements.map(el => 
        el.id === editingElement.id ? { 
          ...el, 
          value: newValue,
          typography: typography || el.typography
        } : el
      ));
      setEditingElement(null);
    }
  };

  const handleCloseEditDialog = () => {
    setEditDialogOpen(false);
    setEditingElement(null);
  };

  const handleTableUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const rows = XLSX.utils.sheet_to_json<any[]>(worksheet, {
          header: 1,
          defval: '', // Provide default value for empty cells
        });

        // Filter out empty rows
        const tableData = rows.filter(row => row.some(cell => cell !== ''));

        if (selectedElement && selectedElement.type === 'table') {
          setElements(elements.map(el => 
            el.id === selectedElement.id ? { 
              ...el, 
              tableData 
            } : el
          ));
        }
      } catch (error) {
        console.error('Error reading or parsing the XLSX file:', error);
        alert('Error parsing Excel file. Please check the format.');
      }
    };
    reader.onerror = (error) => {
      console.error('Error reading the file:', error);
      alert('Error reading the file.');
    };
    reader.readAsArrayBuffer(file);
  };

  const handleChartUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const jsonContent = e.target?.result as string;
        const chartData = JSON.parse(jsonContent);

        if (selectedElement && selectedElement.type === 'chart') {
          setElements(elements.map(el => 
            el.id === selectedElement.id ? { 
              ...el, 
              chartData 
            } : el
          ));
        }
      } catch (error) {
        console.error('Error reading or parsing the JSON file:', error);
        alert('Error parsing JSON file. Please check the format.');
      }
    };
    reader.onerror = (error) => {
      console.error('Error reading the file:', error);
      alert('Error reading the file.');
    };
    reader.readAsText(file);
  };

  const handleElementUpload = (file: File) => {
    if (selectedElement?.type === 'table') {
      handleTableUpload(file);
    } else if (selectedElement?.type === 'chart') {
      handleChartUpload(file);
    }
  };


  useEffect(() => {
    const handleDocumentClick = (event: MouseEvent) => {
      if (selectedElement && selectionBoxRef.current && !selectionBoxRef.current.contains(event.target as Node)) {
        handleElementMenuClose();
      }
    };

    if (selectedElement) {
      document.addEventListener('click', handleDocumentClick);
    }

    return () => {
      document.removeEventListener('click', handleDocumentClick);
    };
  }, [selectedElement, handleElementMenuClose]);

  return (
    <>
      <NavBar
        customActions={
          <Box sx={{ display: 'flex', gap: 1, alignItems: 'center' }}>
             <Button
              variant="contained" color="secondary"
              onClick={toggleSidePanel}
            >
              Config
            </Button>
            <Button
              variant="contained" color="secondary"
              onClick={toggleDrawer}
            >
              Add Elements
            </Button>
            <Button
              variant="contained"
              color="secondary"
              onClick={handleUpload}
            >
              Upload
            </Button>
            <Button variant="contained" color="secondary" onClick={handleSave}>
              Save
            </Button>
            <Button 
              variant="contained" 
              color="secondary" 
              onClick={() => printElementContent('print-content', typographyStyles)}
              startIcon={<PrintIcon />}
            >
              Print
            </Button>
            <Button 
              variant="contained" 
              color="secondary" 
              onClick={() => downloadElementContent('print-content', typographyStyles)}
              startIcon={<DownloadIcon />}
            >
              Download HTML
            </Button>
          </Box>
        }
      />
      <PageContainer id="print-content">
        <StyledPaper className='print-content-wrapper' elevation={3}>
          <input
            type="file"
            ref={fileInputRef}
            style={{ display: 'none' }}
            accept=".xlsx"
            onChange={handleFileChange}
          />
          {elements.map((element) => (
            <ElementRenderer
              key={element.id}
              element={element}
              onClick={handleClick}
              typographyStyles={typographyStyles}
            />
          ))}
          {selectedElement && anchorEl && (
            <Box
              ref={selectionBoxRef}
              sx={{
                position: 'absolute',
                top: anchorEl.offsetTop,
                left: anchorEl.offsetLeft,
                width: anchorEl.offsetWidth,
                height: anchorEl.offsetHeight,
                border: '1px solid #1976d2',
                pointerEvents: 'auto',
                zIndex: 1,
              }}
            >
              <ElementMenu 
                onDelete={handleDeleteElement} 
                onEdit={handleEditElement}
                onDuplicate={handleDuplicateElement}
                onUpload={handleElementUpload}
                elementType={selectedElement?.type}
                currentValue={selectedElement?.value}
              />
              <Box
                sx={{
                  position: 'absolute',
                  top: '50%',
                  left: '50%',
                  transform: 'translate(-50%, -50%)',
                  display: 'flex',
                }}
              >
                <Box
                  onClick={handleAddIconClick}
                  sx={{
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    '&:hover': {
                      backgroundColor: '#f0f0f0',
                    },
                  }}
                >
                  <AddCircleOutlineIcon
                    sx={{
                      color: '#1976d2',
                      backgroundColor: 'white',
                      borderRadius: '50%',
                    }}
                  />
                </Box>
              </Box>
            </Box>
          )}
          <ElementPopover
            anchorEl={popoverAnchorEl}
            onClose={handlePopoverClose}
            onSelect={handleAddElement}
            open={Boolean(popoverAnchorEl)}
          />
        </StyledPaper>
      </PageContainer>
      <SideDrawer
        open={drawerOpen}
        onClose={toggleDrawer}
        onElementSelect={handleDrawerElementSelect}
      />
      <SidePanel
        open={sidePanelOpen}
        onClose={toggleSidePanel}
      />
      <EditDialog
        open={editDialogOpen}
        onClose={handleCloseEditDialog}
        onSave={handleSaveEdit}
        currentValue={editingElement?.value || ''}
        title={`Edit ${editingElement?.type}`}
        elementType={editingElement?.type}
        currentTypography={editingElement?.typography}
      />
    </>
  );
};

export default NewPage;
