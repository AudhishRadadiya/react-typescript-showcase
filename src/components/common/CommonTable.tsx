import type { ReactNode } from 'react'
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from '@mui/material'

export type CommonTableColumn<Row> = {
  id: string
  label: string
  render: (row: Row) => ReactNode
  align?: 'left' | 'center' | 'right'
}

type CommonTableProps<Row> = {
  columns: CommonTableColumn<Row>[]
  rows: Row[]
  getRowId: (row: Row) => string | number
}

export function CommonTable<Row>({
  columns,
  rows,
  getRowId,
}: CommonTableProps<Row>) {
  return (
    <TableContainer component={Paper} elevation={0}>
      <Table>
        <TableHead>
          <TableRow>
            {columns.map((column) => (
              <TableCell
                key={column.id}
                align={column.align ?? 'left'}
                sx={{ fontWeight: 700, whiteSpace: 'nowrap' }}
              >
                {column.label}
              </TableCell>
            ))}
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={getRowId(row)} hover>
              {columns.map((column) => (
                <TableCell key={column.id} align={column.align ?? 'left'}>
                  {column.render(row)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  )
}
