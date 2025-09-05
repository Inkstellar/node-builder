import React from 'react';
import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Paper } from '@mui/material';
import { PageElement } from './ElementRenderer';

interface TableElementProps {
  element: PageElement;
  onClick: (event: React.MouseEvent<HTMLElement>, element: PageElement) => void;
}

const TableElement: React.FC<TableElementProps> = ({ element, onClick }) => {
  return (
    <TableContainer component={Paper} key={element.id} onClick={(e) => onClick(e, element)} style={element.props} sx={{boxShadow:"none",padding:"0.2cm 0"}}>
      <Table>
        <TableHead>
          <TableRow>
            {element.tableData?.[0]?.map((header, index) => (
              <TableCell key={index}>{header}</TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {element.tableData?.slice(1).map((row, rowIndex) => (
            <TableRow key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <TableCell key={cellIndex}>{cell}</TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
};

export default TableElement;
