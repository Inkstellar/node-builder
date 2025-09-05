import React from 'react';
import { Box, Typography } from '@mui/material';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import { PageElement } from './ElementRenderer';

interface ChartElementProps {
  element: PageElement;
  onClick: (event: React.MouseEvent<HTMLElement>, element: PageElement) => void;
}

interface ExtendedChartData extends Highcharts.Options {
  chart?: {
    height?: number;
    width?: number;
  };
  footer?: {
    text?: string;
    style?: React.CSSProperties;
  };
  watermark?: {
    text?: string;
    style?: React.CSSProperties;
  };
}

const ChartElement: React.FC<ChartElementProps> = ({ element, onClick }) => {
  // Default chart options if no chart data is provided
  const defaultChartOptions: Highcharts.Options = {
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
  };

  // Use element's chartData if available, otherwise use default
  const chartData = (element.chartData as ExtendedChartData) || defaultChartOptions;

  // Extract custom properties for footer and watermark
  const { footer, watermark, ...highchartsOptions } = chartData;

  // highchartsOptions contains all Highcharts options including chart dimensions
  const finalChartOptions: Highcharts.Options = highchartsOptions;

  return (
    <Box 
      key={element.id} 
      onClick={(e) => onClick(e, element)} 
      style={element.props}
      sx={{ padding: "0.2cm 0", position: 'relative' }}
    >
      {/* Watermark overlay */}
      {watermark && watermark.text && (
        <Box
          sx={{
            position: 'absolute',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
            zIndex: 1,
            ...watermark.style
          }}
        >
          <Typography
            variant="h4"
            sx={{
              opacity: 0.3,
              fontWeight: 'bold',
              ...watermark.style
            }}
          >
            {watermark.text}
          </Typography>
        </Box>
      )}
      
      {/* Highcharts chart */}
      <Box sx={{ position: 'relative', zIndex: 2 }}>
        <HighchartsReact
          highcharts={Highcharts}
          options={finalChartOptions}
        />
      </Box>

      {/* Footer */}
      {footer && footer.text && (
        <Box sx={{ textAlign: 'center', mt: 1 }}>
          <Typography
            variant="body2"
            sx={{ color: '#666666', fontSize: '12px', ...footer.style }}
          >
            {footer.text}
          </Typography>
        </Box>
      )}
    </Box>
  );
};

export default ChartElement;
