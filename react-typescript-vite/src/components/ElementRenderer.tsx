import React from 'react';
import { Divider, Box, Typography } from '@mui/material';
import { ElementType } from '../types/elements';
import { TypographyStyle } from '../store/typographySlice';
import { TypographySettings } from './EditDialog';
import TableElement from './TableElement';
import ChartElement from './ChartElement';
import ChecklistElement from './ChecklistElement';
import KeyValueElement from './KeyValueElement';
import GridElement from './GridElement';
import Highcharts from 'highcharts';

export interface PageElement {
  id: number;
  type: ElementType;
  value: string;
  props?: React.CSSProperties;
  typography?: TypographySettings;
  tableData?: any[][]; // 2D array for table data
  chartData?: Highcharts.Options; // Chart options for Highcharts
  checklistData?: {
    title: string;
    items: Array<{
      id: number;
      text: string;
      checked: boolean;
    }>;
    checkedIcon: string;
    uncheckedIcon: string;
  };
  keyValueData?: {
    title: string;
    value: string;
  };
  gridData?: {
    items: string[];
    columns: number;
  };
}

interface ElementRendererProps {
  element: PageElement;
  onClick: (event: React.MouseEvent<HTMLElement>, element: PageElement) => void;
  typographyStyles?: TypographyStyle[];
}

const ElementRenderer: React.FC<ElementRendererProps> = ({ element, onClick, typographyStyles }) => {
  // Get the current typography style for this element type if available
  const currentTypographyStyle = typographyStyles?.find(style => style.variant === element.type);
  
  switch (element.type) {
    case 'divider':
      return (
        <Divider
          key={element.id}
          onClick={(e) => onClick(e, element)}
          style={element.props}
        />
      );
    case 'spacer':
      return (
        <Box
          key={element.id}
          onClick={(e) => onClick(e, element)}
          style={element.props}
        />
      );
      case 'add-page':
      return (
        <Box
          className='add-page page-break'
          sx={{ margin: '10px 0',borderTop: '1px dashed #ccc'}}
          key={element.id}
          onClick={(e) => onClick(e, element)}
        />
      );
    case 'table':
      return (
        <TableElement element={element} onClick={onClick} />
      );
    case 'chart':
      return (
        <ChartElement element={element} onClick={onClick} />
      );
    case 'checklist':
      return (
        <ChecklistElement element={element} onClick={onClick} />
      );
    case 'key-value':
      return (
        <KeyValueElement element={element} onClick={onClick} />
      );
    case 'grid':
      return (
        <GridElement element={element} onClick={onClick} />
      );
    default:
      // Handle all text-based elements (h1, h2, body1, body2, etc.)
      // Use dynamic typography styles if available, otherwise fall back to element's own typography or defaults
      return (
        <Typography
          key={element.id}
          onClick={(e) => onClick(e, element)}
          variant={currentTypographyStyle?.variant as any || element.typography?.variant as any || element.type as any}
          sx={{
            fontSize: currentTypographyStyle?.fontSize || element.typography?.fontSize || 16,
            fontWeight: currentTypographyStyle?.fontWeight || element.typography?.fontWeight || 400,
            lineHeight: currentTypographyStyle?.lineHeight || element.typography?.lineHeight || 1.5,
            margin: currentTypographyStyle?.margin || element.typography?.margin || '',
            padding: currentTypographyStyle?.padding || element.typography?.padding || '',
            ...element.props
          }}
        >
          {element.value}
        </Typography>
      );
  }
};

export default ElementRenderer;
