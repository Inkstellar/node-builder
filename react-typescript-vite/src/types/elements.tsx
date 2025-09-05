import { 
  Title, 
  TextFields, 
  HorizontalRule, 
  SpaceBar,
  TableChart,
  ShowChart,
  PostAdd,
  Checklist,
  Label,
  GridOn
} from '@mui/icons-material';
import { TypographyStyle } from '../store/typographySlice';

export type ElementType = string;

export interface ElementDefinition {
  type: ElementType;
  label: string;
  icon: JSX.Element;
  name: string;
  variantPattern?: string;
}

// Function to get element definitions based on typography styles
export const getElementDefinitions = (typographyStyles: TypographyStyle[]): ElementDefinition[] => {
  const staticDefinitions: ElementDefinition[] = [
    { 
      type: 'divider', 
      label: 'Divider', 
      name: 'Divider',
      icon: <HorizontalRule /> 
    },
    { 
      type: 'spacer', 
      label: 'Spacer', 
      name: 'Spacer',
      icon: <SpaceBar /> 
    },
    { 
      type: 'add-page', 
      label: 'Add Page', 
      name: 'Add Page',
      icon: <PostAdd /> 
    },
    { 
      type: 'table', 
      label: 'Table', 
      name: 'Table',
      icon: <TableChart /> 
    },
    { 
      type: 'chart', 
      label: 'Chart', 
      name: 'Chart',
      icon: <ShowChart /> 
    },
    { 
      type: 'checklist', 
      label: 'Checklist', 
      name: 'Checklist',
      icon: <Checklist /> 
    },
    { 
      type: 'key-value', 
      label: 'Key-Value', 
      name: 'Key-Value',
      icon: <Label /> 
    },
    { 
      type: 'grid', 
      label: 'Grid', 
      name: 'Grid',
      icon: <GridOn /> 
    },
  ];

  const typographyDefinitions: ElementDefinition[] = typographyStyles.map(style => {
    let icon: JSX.Element;
    if (style.variant.startsWith('h')) {
      icon = <Title />;
    } else if (style.variant.startsWith('body')) {
      icon = <TextFields />;
    } else {
      icon = <TextFields />; // Default icon for other text variants
    }
    return {
      type: style.variant,
      label: style.name,
      name: style.name,
      icon: icon,
    };
  });

  return [...staticDefinitions, ...typographyDefinitions];
};

// Helper function to get element definition by type with typography styles
export const getElementDefinition = (type: ElementType, typographyStyles: TypographyStyle[]): ElementDefinition | undefined => {
  const defs = getElementDefinitions(typographyStyles);
  return defs.find(element => element.type === type);
};
