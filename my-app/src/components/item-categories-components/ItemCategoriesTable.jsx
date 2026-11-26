import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { useItemCategoriesContext } from '../../context/ItemCategoriesContext';
import { TableActionButtons } from '../common-components';

const CATEGORY_COL_WIDTHS = ['60px', '32%', '24%', '28%', '110px'];

export default function ItemCategoriesTable() {
  const {
    filteredCategories,
    openEditModal,
    openDeleteModal,
    currentPage = 1,
    pageSize = 10,
    isCategoriesLoading,
  } = useItemCategoriesContext();

  return (
    <Box
      sx={{
        width: '100%',
        mt: '4px',
        flex: 1,
        minHeight: 0,
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      <TableContainer
        sx={{
          width: '100%',
          flex: 1,
          minHeight: 0,
          overflowY: 'auto',
          overflowX: 'auto',
          paddingRight: '4px',
          scrollbarWidth: 'thin',
          scrollbarColor: '#cbd5e1 transparent',
          '&::-webkit-scrollbar': {
            width: '6px',
            height: '6px',
          },
          '&::-webkit-scrollbar-track': {
            background: 'transparent',
          },
          '&::-webkit-scrollbar-thumb': {
            backgroundColor: 'rgba(0, 0, 0, 0.15)',
            borderRadius: '4px',
          },
        }}
      >
        <Table
          sx={{
            width: '100%',
            borderCollapse: 'separate',
            borderSpacing: 0,
            minWidth: '780px',
            tableLayout: 'fixed',
            '& thead th, & .MuiTableCell-head': {
              position: 'sticky',
              top: 0,
              zIndex: 2,
              backgroundColor: '#ffffff',
              color: '#596279',
              fontSize: '0.75rem',
              fontWeight: 500,
              padding: '14px 12px 12px 12px',
              borderBottom: '1.6px dashed #B2B6C1 !important',
              whiteSpace: 'nowrap',
            },
            '& tbody tr, & .MuiTableRow-root': {
              height: '52px',
              transition: 'background-color 0.15s ease',
              '&:hover': {
                backgroundColor: '#f8fafc',
              },
              '&:last-child td, &:last-child .MuiTableCell-root': {
                borderBottom: 'none',
              },
            },
            '& tbody td, & .MuiTableCell-body': {
              height: '52px',
              padding: '0 12px',
              borderBottom: '1px solid #dadbdd',
              fontSize: '1rem',
              fontWeight: 400,
              color: '#071437',
              verticalAlign: 'middle',
              whiteSpace: 'nowrap',
            },
          }}
        >
          <Box component="colgroup">
            {CATEGORY_COL_WIDTHS.map((width, idx) => (
              <Box component="col" key={idx} sx={{ width }} />
            ))}
          </Box>

          <TableHead>
            <TableRow>
              <TableCell style={{ width: '60px', paddingLeft: '8px' }}>#</TableCell>
              <TableCell>Category Name</TableCell>
              <TableCell>Total Items</TableCell>
              <TableCell>Created At</TableCell>
              <TableCell align="right" style={{ width: '110px', paddingRight: '12px' }}>
                Actions
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {isCategoriesLoading && filteredCategories.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 6, color: '#8e9baf' }}>
                  <Typography variant="body2">Loading categories...</Typography>
                </TableCell>
              </TableRow>
            ) : filteredCategories.length === 0 ? (
              <TableRow>
                <TableCell colSpan={5} align="center" sx={{ py: 6, color: '#8e9baf' }}>
                  <Typography variant="body2">No categories found matching your search.</Typography>
                </TableCell>
              </TableRow>
            ) : (
              filteredCategories.map((category, index) => (
                <TableRow key={category.id || category.categoryId}>
                  {/* 1. # */}
                  <TableCell style={{ width: '60px', paddingLeft: '8px' }}>
                    {(currentPage - 1) * pageSize + index + 1}
                  </TableCell>

                  {/* 2. Category Name */}
                  <TableCell>
                    {category.name || category.categoryName}
                  </TableCell>

                  {/* 3. Total Items */}
                  <TableCell>
                    {category.totalItems}
                  </TableCell>

                  {/* 4. Created At */}
                  <TableCell>
                    {category.createdAt}
                  </TableCell>

                  {/* 5. Actions */}
                  <TableCell align="right" style={{ paddingRight: '12px' }}>
                    <TableActionButtons
                      onEdit={() => openEditModal(category)}
                      editTitle="Edit Category"
                      onDelete={() => openDeleteModal(category)}
                      deleteTitle="Delete Category"
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>
    </Box>
  );
}
