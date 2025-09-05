import { createSlice, PayloadAction } from '@reduxjs/toolkit';

export interface TypographyStyle {
  id: string;
  name: string;
  variant: string;
  fontSize: number;
  fontWeight: number;
  lineHeight?: number;
  margin?: string;
  padding?: string;
}

export interface TypographyState {
  styles: TypographyStyle[];
}

const initialState: TypographyState = {
  styles: [
    {
      id: '1',
      name: 'Heading 1',
      variant: 'h1',
      fontSize: 24,
      fontWeight: 600
    },
    {
      id: '2',
      name: 'Body 1',
      variant: 'body1',
      fontSize: 16,
      fontWeight: 400
    }
  ]
};

export const typographySlice = createSlice({
  name: 'typography',
  initialState,
  reducers: {
    addTypographyStyle: (state, action: PayloadAction<Omit<TypographyStyle, 'id'>>) => {
      const newStyle = {
        ...action.payload,
        id: Date.now().toString()
      };
      state.styles.push(newStyle);
    },
    updateTypographyStyle: (state, action: PayloadAction<TypographyStyle>) => {
      const index = state.styles.findIndex(style => style.id === action.payload.id);
      if (index !== -1) {
        state.styles[index] = action.payload;
      }
    },
    removeTypographyStyle: (state, action: PayloadAction<string>) => {
      state.styles = state.styles.filter(style => style.id !== action.payload);
    },
    importTypographyStyles: (state, action: PayloadAction<TypographyStyle[]>) => {
      state.styles = action.payload;
    }
  }
});

export const { addTypographyStyle, updateTypographyStyle, removeTypographyStyle, importTypographyStyles } = typographySlice.actions;
export default typographySlice.reducer;
