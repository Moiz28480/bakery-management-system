import { useState, useRef, useMemo } from 'react';
import { useFormik } from 'formik';
import * as Yup from 'yup';
import {
  Dialog,
  DialogContent,
  DialogActions,
  DialogTitle,
  IconButton,
  Box,
  Grid,
  Stack,
  Typography,
  Button,
  TextField,
  Select,
  MenuItem,
  InputLabel,
  InputAdornment,
  FormLabel,
} from '@mui/material';
import {
  useItemDetail,
  useCreateItem,
  useUpdateItem,
  useUpdateItemStock,
  useDeleteItem,
} from '../../services/catalog/useCatalogQueries';
import { getAssetUrl } from '../../services/client/createApiClient';
import { formatErrorMessage } from '../../services/client/apiService';
import { colors } from '../../context/theme';
import { AppDialogHeader, ImageUploadBox, ConfirmDeleteDialog, showToast } from '../common-components';

import CloseModalIcon from '../../assets/image/svgs/close-modal.svg?react';
import StepperIcon from '../../assets/image/svgs/stepper.svg?react';
import DropdownChevronIcon from '../../assets/image/svgs/dropdown-chevron.svg?react';
import iconModalVat from '../../assets/image/item-list-images/icon-modal-item-vat.png';
import iconModalCode from '../../assets/image/item-list-images/icon-modal-item-code.png';
import iconModalCategory from '../../assets/image/item-list-images/icon-modal-item-category.png';
import iconModalStock from '../../assets/image/item-list-images/icon-modal-item-stock.png';
import iconModalType from '../../assets/image/item-list-images/icon-modal-item-type.png';
import iconModalPrice from '../../assets/image/item-list-images/icon-modal-item-price.png';
import iconModalCost from '../../assets/image/item-list-images/icon-modal-item-cost.png';
import iconModalName from '../../assets/image/item-list-images/icon-modal-item-name.png';
import baguetteImg from '../../assets/image/item-list-images/product-thumb-baguette.jpg';

// ─── 1. View Item Dialog ─────────────────────────────────────────────────────
const infoIconSx = {
  width: '44px',
  height: '44px',
  objectFit: 'contain',
  flexShrink: 0,
};

const infoLabelSx = {
  fontSize: '12.5px',
  color: '#596279',
  fontWeight: 400,
  lineHeight: 1.2,
  marginBottom: '3px',
};

const infoValSx = {
  fontSize: '15.5px',
  fontWeight: 700,
  color: '#071437',
  lineHeight: 1.2,
};

const infoSubSx = {
  fontSize: '12px',
  fontWeight: 400,
  color: '#596279',
  marginLeft: '3px',
};

function ViewItemDialog({ item, onClose }) {
  const itemId = item?.id || item?.itemId;
  const { data: itemDetail } = useItemDetail(itemId, { enabled: Boolean(itemId) });

  const displayName = itemDetail?.name || item?.name || 'Unnamed Item';
  const displayCode = itemDetail?.itemCode || item?.code || `ITM-${itemId}`;
  const displayCategory = itemDetail?.category || item?.category || 'General';
  const displayStock = itemDetail?.totalStock ?? item?.inStock ?? item?.stock ?? 0;
  const rawType = itemDetail?.itemType || item?.type || item?.itemType || 'Home-made';
  const displayType = String(rawType).toLowerCase().includes('bought') ? 'Bought' : 'Home-made';

  const rawVat = itemDetail?.vatRate !== undefined ? itemDetail.vatRate : item?.vatRate;
  const vatDisplay =
    rawVat !== undefined
      ? Number(rawVat) <= 1
        ? `${Math.round(Number(rawVat) * 100)}%`
        : `${Math.round(Number(rawVat))}%`
      : '5%';
  const vatSubText =
    rawVat !== undefined
      ? Number(rawVat) <= 0.05
        ? 'Low Tax'
        : 'Standard Tax'
      : 'Low Tax';

  const rawPrice = itemDetail?.price !== undefined ? itemDetail.price : item?.price;
  const priceDisplay = rawPrice !== undefined ? `$${Number(rawPrice).toFixed(2)}` : '$0.00';
  const priceSubText = displayCategory?.toLowerCase()?.includes('cake') ? 'per cake' : 'per item';

  const rawCost = itemDetail?.cost !== undefined ? itemDetail.cost : item?.cost;
  const costDisplay =
    rawCost !== undefined
      ? `$${Number(rawCost).toFixed(2)}`
      : rawPrice !== undefined
        ? `$${(Number(rawPrice) * 0.6).toFixed(2)}`
        : '$15.00';

  const rawImageUrl = itemDetail?.imageUrl || item?.imageUrl;
  const displayImage = rawImageUrl ? getAssetUrl(rawImageUrl) : (item?.image || baguetteImg);

  return (
    <Dialog
      open
      onClose={onClose}
      maxWidth={false}
      aria-labelledby="view-item-dialog-title"
      slotProps={{ paper: { variant: 'viewItemDialog' } }}
    >
      <IconButton
        type="button"
        onClick={onClose}
        size="small"
        aria-label="Close"
        color="modalClose"
        sx={{
          position: 'absolute',
          top: { xs: '14px', sm: '20px' },
          right: { xs: '14px', sm: '20px' },
          zIndex: 10,
        }}
      >
        <CloseModalIcon width={14} height={14} style={{ flexShrink: 0 }} />
      </IconButton>

      <Box
        sx={{
          width: '316px',
          maxWidth: '100%',
          height: '148px',
          margin: '0 auto',
          borderRadius: '12px',
          overflow: 'hidden',
          border: '1px solid #db5942',
          backgroundColor: '#ffffff',
        }}
      >
        <Box
          component="img"
          src={displayImage}
          alt={displayName}
          onError={(e) => {
            e.currentTarget.src = baguetteImg;
          }}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'contain',
            display: 'block',
            borderRadius: '12px',
          }}
        />
      </Box>

      <DialogTitle id="view-item-dialog-title">{displayName}</DialogTitle>

      <DialogContent sx={{ p: 0, overflowY: 'visible' }}>
        <Grid container spacing={{ xs: '16px', sm: '24px' }} sx={{ px: '4px' }}>
          <Grid size={{ xs: 6 }}>
            <Stack direction="row" spacing="12px" sx={{ alignItems: 'center' }}>
              <Box component="img" src={iconModalCode} alt="Item Code" sx={infoIconSx} />
              <Box>
                <Typography sx={infoLabelSx}>Item Code</Typography>
                <Typography sx={infoValSx}>{displayCode}</Typography>
              </Box>
            </Stack>
          </Grid>

          <Grid size={{ xs: 6 }}>
            <Stack direction="row" spacing="12px" sx={{ alignItems: 'center' }}>
              <Box component="img" src={iconModalStock} alt="Total Items in Stock" sx={infoIconSx} />
              <Box>
                <Typography sx={infoLabelSx}>Total Items in Stock</Typography>
                <Typography sx={infoValSx}>{displayStock}</Typography>
              </Box>
            </Stack>
          </Grid>

          <Grid size={{ xs: 6 }}>
            <Stack direction="row" spacing="12px" sx={{ alignItems: 'center' }}>
              <Box component="img" src={iconModalCategory} alt="Item Category" sx={infoIconSx} />
              <Box>
                <Typography sx={infoLabelSx}>Item Category</Typography>
                <Typography sx={infoValSx}>{displayCategory}</Typography>
              </Box>
            </Stack>
          </Grid>

          <Grid size={{ xs: 6 }}>
            <Stack direction="row" spacing="12px" sx={{ alignItems: 'center' }}>
              <Box component="img" src={iconModalType} alt="Item Type" sx={infoIconSx} />
              <Box>
                <Typography sx={infoLabelSx}>Item Type</Typography>
                <Typography sx={infoValSx}>{displayType}</Typography>
              </Box>
            </Stack>
          </Grid>

          <Grid size={{ xs: 6 }}>
            <Stack direction="row" spacing="12px" sx={{ alignItems: 'center' }}>
              <Box component="img" src={iconModalVat} alt="VAT Rate" sx={infoIconSx} />
              <Box>
                <Typography sx={infoLabelSx}>VAT Rate</Typography>
                <Typography sx={infoValSx}>
                  {vatDisplay}{' '}
                  <Typography component="span" sx={infoSubSx}>
                    {vatSubText}
                  </Typography>
                </Typography>
              </Box>
            </Stack>
          </Grid>

          <Grid size={{ xs: 6 }}>
            <Stack direction="row" spacing="12px" sx={{ alignItems: 'center' }}>
              <Box component="img" src={iconModalPrice} alt="Price" sx={infoIconSx} />
              <Box>
                <Typography sx={infoLabelSx}>Price</Typography>
                <Typography sx={infoValSx}>
                  {priceDisplay}{' '}
                  <Typography component="span" sx={infoSubSx}>
                    {priceSubText}
                  </Typography>
                </Typography>
              </Box>
            </Stack>
          </Grid>

          <Grid size={{ xs: 6 }}>
            <Stack direction="row" spacing="12px" sx={{ alignItems: 'center' }}>
              <Box component="img" src={iconModalCost} alt="Cost" sx={infoIconSx} />
              <Box>
                <Typography sx={infoLabelSx}>Cost</Typography>
                <Typography sx={{ ...infoValSx, color: '#db5942' }}>
                  {costDisplay}{' '}
                  <Typography component="span" sx={infoSubSx}>
                    Production cost
                  </Typography>
                </Typography>
              </Box>
            </Stack>
          </Grid>
        </Grid>
      </DialogContent>
    </Dialog>
  );
}

// ─── 2. Update Stock Dialog ──────────────────────────────────────────────────
function UpdateStockDialog({ item, onClose, categories = [] }) {
  const itemId = item?.id || item?.itemId;
  const { data: itemDetail } = useItemDetail(itemId, { enabled: Boolean(itemId) });

  const [stockInput, setStockInput] = useState(() => String(item?.inStock ?? item?.stock ?? ''));
  const [userEdited, setUserEdited] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const updateStockMutation = useUpdateItemStock({
    onSuccess: () => {
      showToast('success', 'Stock updated successfully');
      onClose();
    },
    onError: (err) => {
      const msg = formatErrorMessage(err, 'Failed to update stock');
      setErrorMessage(msg);
      showToast('error', msg);
    },
  });

  const displayName = itemDetail?.name || item?.name || '';
  const displayCode = itemDetail?.itemCode || item?.code || `ITM-${itemId}`;
  const displayCategory = itemDetail?.category || item?.category || 'General';
  const currentStock = itemDetail?.totalStock !== undefined ? itemDetail.totalStock : (item?.inStock ?? item?.stock ?? 0);
  const newStock = userEdited
    ? stockInput
    : (itemDetail?.totalStock !== undefined ? String(itemDetail.totalStock) : stockInput);

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (updateStockMutation.isPending) return;

    if (newStock === '' || isNaN(Number(newStock)) || Number(newStock) < 0) {
      setErrorMessage('Please enter a valid stock quantity');
      return;
    }

    setErrorMessage('');

    // Find categoryId
    let resolvedCategoryId = itemDetail?.categoryId || item?.categoryId;
    if (!resolvedCategoryId && categories.length > 0) {
      const cat = categories.find(
        (c) => (c.categoryName || c.name || '').toLowerCase() === displayCategory.toLowerCase()
      );
      resolvedCategoryId = cat?.categoryId || cat?.id || 1;
    }

    updateStockMutation.mutate({
      itemId: Number(itemId),
      updateData: {
        itemId: Number(itemId),
        Name: displayName,
        CategoryId: Number(resolvedCategoryId) || 1,
        ItemType: itemDetail?.itemType || item?.type || 'Bought',
        VatRate: itemDetail?.vatRate ?? item?.vatRate ?? 0.05,
        Price: itemDetail?.price ?? item?.price ?? 0,
        imageUrl: itemDetail?.imageUrl || item?.imageUrl || item?.image || null,
        newStockQuantity: Number(newStock),
      },
    });
  };

  return (
    <Dialog
      open
      onClose={onClose}
      maxWidth={false}
      aria-labelledby="update-stock-dialog-title"
      slotProps={{
        paper: {
          variant: 'updateStockDialog',
          component: 'form',
          noValidate: true,
          onSubmit: handleSubmit,
        },
      }}
    >
      <AppDialogHeader id="update-stock-dialog-title" title="Update Stock Quantity" onClose={onClose} />

      <DialogContent sx={{ p: '26px 28px 22px 28px', overflowY: 'auto' }}>
        {errorMessage && (
          <Box
            sx={{
              backgroundColor: '#fef2f2',
              border: '1px solid #fee2e2',
              borderRadius: '10px',
              padding: '10px 14px',
              color: '#dc2626',
              fontSize: '13.5px',
              fontWeight: 500,
              mb: '16px',
            }}
          >
            {errorMessage}
          </Box>
        )}

        <Grid container spacing={{ xs: '16px', sm: '22px' }} sx={{ mb: '28px' }}>
          <Grid size={{ xs: 12, sm: 6 }}>
            <Stack direction="row" spacing="14px" sx={{ alignItems: 'center' }}>
              <Box component="img" src={iconModalName} alt="Item name" sx={{ width: '46px', height: '46px', objectFit: 'contain', flexShrink: 0 }} />
              <Box>
                <Typography sx={{ fontSize: '13.5px', color: '#64748b', fontWeight: 400, lineHeight: 1.3, mb: '3px' }}>Item name</Typography>
                <Typography sx={{ fontSize: '16px', fontWeight: 700, color: '#0b192c', lineHeight: 1.25 }}>{displayName}</Typography>
              </Box>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <Stack direction="row" spacing="14px" sx={{ alignItems: 'center' }}>
              <Box component="img" src={iconModalCode} alt="Item Code" sx={{ width: '46px', height: '46px', objectFit: 'contain', flexShrink: 0 }} />
              <Box>
                <Typography sx={{ fontSize: '13.5px', color: '#64748b', fontWeight: 400, lineHeight: 1.3, mb: '3px' }}>Item Code</Typography>
                <Typography sx={{ fontSize: '16px', fontWeight: 700, color: '#0b192c', lineHeight: 1.25 }}>{displayCode}</Typography>
              </Box>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <Stack direction="row" spacing="14px" sx={{ alignItems: 'center' }}>
              <Box component="img" src={iconModalCategory} alt="Item Category" sx={{ width: '46px', height: '46px', objectFit: 'contain', flexShrink: 0 }} />
              <Box>
                <Typography sx={{ fontSize: '13.5px', color: '#64748b', fontWeight: 400, lineHeight: 1.3, mb: '3px' }}>Item Category</Typography>
                <Typography sx={{ fontSize: '16px', fontWeight: 700, color: '#0b192c', lineHeight: 1.25 }}>{displayCategory}</Typography>
              </Box>
            </Stack>
          </Grid>

          <Grid size={{ xs: 12, sm: 6 }}>
            <Stack direction="row" spacing="14px" sx={{ alignItems: 'center' }}>
              <Box component="img" src={iconModalStock} alt="Total Items in Stock" sx={{ width: '46px', height: '46px', objectFit: 'contain', flexShrink: 0 }} />
              <Box>
                <Typography sx={{ fontSize: '13.5px', color: '#64748b', fontWeight: 400, lineHeight: 1.3, mb: '3px' }}>Total Items in Stock</Typography>
                <Typography sx={{ fontSize: '16px', fontWeight: 700, color: '#0b192c', lineHeight: 1.25 }}>{currentStock}</Typography>
              </Box>
            </Stack>
          </Grid>
        </Grid>

        <Stack
          direction={{ xs: 'column', sm: 'row' }}
          sx={{
            alignItems: { xs: 'flex-start', sm: 'center' },
            justifyContent: 'space-between',
            gap: '16px',
          }}
        >
          <FormLabel
            htmlFor="newStockQtyInput"
            sx={{
              fontSize: '15px',
              fontWeight: 500,
              color: '#0b192c',
              whiteSpace: 'nowrap',
              m: 0,
            }}
          >
            New Stock Quantity
          </FormLabel>
          <Box sx={{ width: { xs: '100%', sm: '326px' }, flex: { sm: '0 0 326px' } }}>
            <TextField
              id="newStockQtyInput"
              type="number"
              value={newStock}
              onChange={(e) => {
                setUserEdited(true);
                setStockInput(e.target.value);
              }}
              placeholder="Enter new stock amount"
              size="pill"
              fullWidth
              disabled={updateStockMutation.isPending}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end" sx={{ mr: '4px', pointerEvents: 'none' }}>
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Box>
        </Stack>
      </DialogContent>

      <DialogActions disableSpacing sx={{ p: '0 28px 26px 28px', gap: '12px' }}>
        <Button variant="cancel" disabled={updateStockMutation.isPending} onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" variant="submit" disabled={updateStockMutation.isPending}>
          {updateStockMutation.isPending ? 'Updating...' : 'Update Stock'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

// ─── 3. Add Item Dialog (Managed with Formik & Yup) ──────────────────────────

const addItemValidationSchema = Yup.object({
  name: Yup.string()
    .trim()
    .required('Please enter an item name'),
  categoryId: Yup.string()
    .required('Please select a category'),
  type: Yup.string(),
  vatRate: Yup.number()
    .transform((value, originalValue) => (originalValue === '' ? null : value))
    .nullable()
    .min(0, 'VAT rate cannot be negative'),
  price: Yup.number()
    .transform((value, originalValue) => (originalValue === '' ? NaN : value))
    .typeError('Please enter a valid price')
    .required('Please enter per item price')
    .min(0, 'Price cannot be negative'),
});

function AddItemDialog({ onClose, categories = [] }) {
  const [imagePreview, setImagePreview] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [errorMessage, setErrorMessage] = useState('');
  const fileInputRef = useRef(null);

  // TanStack React Query mutation hook to call POST /api/Items
  const createItemMutation = useCreateItem({
    onSuccess: () => {
      showToast('success', 'Item created successfully');
      onClose();
    },
    onError: (err) => {
      const msg = formatErrorMessage(err, 'Failed to save item');
      setErrorMessage(msg);
      showToast('error', msg);
    },
  });

  const formik = useFormik({
    initialValues: {
      name: '',
      categoryId: '',
      type: 'Home-made',
      vatRate: '',
      price: '',
    },
    validationSchema: addItemValidationSchema,
    onSubmit: (values) => {
      if (createItemMutation.isPending) return;
      setErrorMessage('');

      const cleanVatString = String(values.vatRate || '5').replace('%', '').trim();
      const rawVatNumber = parseFloat(cleanVatString) || 5;
      const normalizedVatRate = rawVatNumber > 1 ? rawVatNumber / 100 : rawVatNumber;

      // Clean price value
      const cleanPrice = parseFloat(String(values.price || '0').replace('$', '').trim()) || 0;

      // Prepare multipart/form-data payload for the backend API
      const formData = new FormData();
      formData.append('Name', values.name.trim());
      formData.append('CategoryId', String(values.categoryId));
      formData.append('ItemType', values.type || 'Home-made');
      formData.append('VatRate', String(normalizedVatRate));
      formData.append('Price', String(cleanPrice));

      if (imageFile instanceof File) {
        formData.append('imageFile', imageFile);
      }

      // Execute backend mutation
      createItemMutation.mutate(formData);
    },
  });

  return (
    <Dialog
      open
      onClose={onClose}
      maxWidth={false}
      aria-labelledby="add-item-dialog-title"
      slotProps={{
        paper: {
          variant: 'itemFormDialog',
          component: 'form',
          noValidate: true,
          onSubmit: formik.handleSubmit,
        },
      }}
    >
      <AppDialogHeader id="add-item-dialog-title" title="Add New Item" onClose={onClose} />

      <DialogContent sx={{ p: '24px 28px', overflowY: 'auto' }}>
        {/* Backend / API error banner */}
        {errorMessage && (
          <Box
            sx={{
              backgroundColor: '#fef2f2',
              border: '1px solid #fee2e2',
              borderRadius: '10px',
              padding: '10px 14px',
              color: '#dc2626',
              fontSize: '13.5px',
              fontWeight: 500,
              mb: '16px',
            }}
          >
            {errorMessage}
          </Box>
        )}

        {/* Image Upload Component */}
        <ImageUploadBox
          id="addItemFileInput"
          imagePreview={imagePreview}
          onImageChange={(url, file) => {
            setImagePreview(url);
            setImageFile(file);
          }}
          onImageRemove={() => {
            setImagePreview(null);
            setImageFile(null);
          }}
          inputRef={fileInputRef}
        />

        <Box className="form-fields">
          {/* 1. Item Name */}
          <Box>
            <InputLabel htmlFor="addItemName">Name</InputLabel>
            <TextField
              id="addItemName"
              name="name"
              value={formik.values.name}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="enter item name here..."
              size="pill"
              fullWidth
              disabled={createItemMutation.isPending}
              error={Boolean(formik.touched.name && formik.errors.name)}
              helperText={formik.touched.name && formik.errors.name}
            />
          </Box>

          {/* 2. Category Dropdown */}
          <Box>
            <InputLabel htmlFor="addItemCategory">Category</InputLabel>
            <Select
              id="addItemCategory"
              name="categoryId"
              value={formik.values.categoryId !== '' ? Number(formik.values.categoryId) : ''}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              displayEmpty
              size="pill"
              fullWidth
              disabled={createItemMutation.isPending}
              error={Boolean(formik.touched.categoryId && formik.errors.categoryId)}
              sx={{
                '& .MuiSelect-select': {
                  color: formik.values.categoryId ? '#0b192c' : `${colors.placeholderGrey} !important`,
                },
              }}
              IconComponent={DropdownChevronIcon}
            >
              <MenuItem value="" disabled sx={{ color: colors.placeholderGrey }}>
                Select a Category Name
              </MenuItem>
              {categories.map((cat) => {
                const catId = Number(cat.categoryId ?? cat.id);
                return (
                  <MenuItem key={catId} value={catId}>
                    {cat.categoryName || cat.name}
                  </MenuItem>
                );
              })}
            </Select>
            {Boolean(formik.touched.categoryId && formik.errors.categoryId) && (
              <Typography sx={{ color: '#d32f2f', fontSize: '0.75rem', mt: '4px', ml: '14px' }}>
                {formik.errors.categoryId}
              </Typography>
            )}
          </Box>

          {/* 3. Item Type Dropdown */}
          <Box>
            <InputLabel htmlFor="addItemType">Item Type</InputLabel>
            <Select
              id="addItemType"
              name="type"
              value={formik.values.type}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              displayEmpty
              size="pill"
              fullWidth
              disabled={createItemMutation.isPending}
              sx={{
                '& .MuiSelect-select': {
                  color: formik.values.type ? '#0b192c' : `${colors.placeholderGrey} !important`,
                },
              }}
              IconComponent={DropdownChevronIcon}
            >
              <MenuItem value="" disabled sx={{ color: colors.placeholderGrey }}>
                Select an Item Type
              </MenuItem>
              <MenuItem value="Home-made">Home-made</MenuItem>
              <MenuItem value="Bought">Bought</MenuItem>
            </Select>
          </Box>

          {/* 4. VAT Rate */}
          <Box>
            <InputLabel htmlFor="addItemVat">Vat Rate</InputLabel>
            <TextField
              id="addItemVat"
              name="vatRate"
              value={formik.values.vatRate}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="enter item vat rate here..."
              size="pill"
              type="number"
              fullWidth
              disabled={createItemMutation.isPending}
              error={Boolean(formik.touched.vatRate && formik.errors.vatRate)}
              helperText={formik.touched.vatRate && formik.errors.vatRate}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end" sx={{ mr: '4px', pointerEvents: 'none' }}>
                      <StepperIcon />
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Box>

          {/* 5. Price */}
          <Box>
            <InputLabel htmlFor="addItemPrice">Per Item Price</InputLabel>
            <TextField
              id="addItemPrice"
              name="price"
              value={formik.values.price}
              onChange={formik.handleChange}
              onBlur={formik.handleBlur}
              placeholder="enter per item price here..."
              size="pill"
              type="number"
              fullWidth
              disabled={createItemMutation.isPending}
              error={Boolean(formik.touched.price && formik.errors.price)}
              helperText={formik.touched.price && formik.errors.price}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end" sx={{ mr: '4px', pointerEvents: 'none' }}>
                      <StepperIcon />
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Box>
        </Box>
      </DialogContent>

      <DialogActions disableSpacing>
        <Button variant="cancel" disabled={createItemMutation.isPending} onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" variant="submit" disabled={createItemMutation.isPending}>
          {createItemMutation.isPending ? 'Saving...' : 'Save Item'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

// ─── 4. Edit Item Dialog ─────────────────────────────────────────────────────
function EditItemDialog({ item, onClose, categories = [] }) {
  const itemId = item?.id || item?.itemId;
  const { data: itemDetail } = useItemDetail(itemId, { enabled: Boolean(itemId) });

  const initialCategoryId = useMemo(() => {
    const rawCatId = item?.categoryId ?? item?.CategoryId;
    if (rawCatId) return Number(rawCatId);
    if (item?.category || item?.categoryName) {
      const match = categories.find(
        (c) => (c.name || c.categoryName || '').toLowerCase() === (item.category || item.categoryName).toLowerCase()
      );
      if (match) return Number(match.categoryId ?? match.id);
    }
    return categories[0] ? Number(categories[0].categoryId ?? categories[0].id) : '';
  }, [item, categories]);

  const [itemData, setItemData] = useState(() => {
    const rawVat = item?.vatRate;
    const vatVal =
      rawVat !== undefined
        ? Number(rawVat) <= 1
          ? Math.round(Number(rawVat) * 100)
          : Math.round(Number(rawVat))
        : 5;

    return {
      name: item?.name || '',
      categoryId: initialCategoryId,
      type: item?.type || 'Bought',
      vatRate: String(vatVal),
      price: item?.price !== undefined ? String(Number(item.price).toFixed(2)) : '0.00',
    };
  });

  const [userModifiedFields, setUserModifiedFields] = useState({});
  const [imagePreview, setImagePreview] = useState(() => item?.image || null);
  const [errorMessage, setErrorMessage] = useState('');
  const [prevDetailId, setPrevDetailId] = useState(null);

  // Synchronize detailed fields when asynchronous query completes without overwriting user edits
  const detailId = itemDetail ? (itemDetail.itemId || itemDetail.id) : null;
  if (itemDetail && prevDetailId !== detailId) {
    setPrevDetailId(detailId);

    let detailCatId = itemDetail.categoryId ? Number(itemDetail.categoryId) : null;
    if (!detailCatId && itemDetail.category) {
      const match = categories.find(
        (c) => (c.name || c.categoryName || '').toLowerCase() === itemDetail.category.toLowerCase()
      );
      if (match) detailCatId = Number(match.categoryId ?? match.id);
    }

    const rawVat = itemDetail.vatRate !== undefined ? itemDetail.vatRate : item?.vatRate;
    const vatVal =
      rawVat !== undefined
        ? Number(rawVat) <= 1
          ? Math.round(Number(rawVat) * 100)
          : Math.round(Number(rawVat))
        : 5;
    const rawPrice = itemDetail.price !== undefined ? itemDetail.price : item?.price;

    setItemData((prev) => ({
      name: userModifiedFields.name ? prev.name : (itemDetail.name || prev.name),
      categoryId: userModifiedFields.categoryId
        ? prev.categoryId
        : (detailCatId ?? prev.categoryId),
      type: userModifiedFields.type
        ? prev.type
        : (itemDetail.itemType || prev.type),
      vatRate: userModifiedFields.vatRate
        ? prev.vatRate
        : String(vatVal),
      price: userModifiedFields.price
        ? prev.price
        : (rawPrice !== undefined ? String(Number(rawPrice).toFixed(2)) : prev.price),
    }));

    if (itemDetail.imageUrl && !userModifiedFields.image) {
      setImagePreview(getAssetUrl(itemDetail.imageUrl));
    }
  }

  const updateItemMutation = useUpdateItem({
    onSuccess: () => {
      showToast('success', 'Item updated successfully');
      onClose();
    },
    onError: (err) => {
      const msg = formatErrorMessage(err, 'Failed to update item');
      setErrorMessage(msg);
      showToast('error', msg);
    },
  });

  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    const { name: fieldName, value } = e.target;
    setUserModifiedFields((prev) => ({ ...prev, [fieldName]: true }));
    setItemData((prev) => ({
      ...prev,
      [fieldName]: fieldName === 'categoryId' && value !== '' ? Number(value) : value,
    }));
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (updateItemMutation.isPending) return;

    if (!itemData.name.trim()) {
      setErrorMessage('Please enter an item name');
      return;
    }
    if (!itemData.categoryId) {
      setErrorMessage('Please select a category');
      return;
    }

    setErrorMessage('');

    const cleanVatString = String(itemData.vatRate || '5').replace('%', '').trim();
    const rawVatNumber = parseFloat(cleanVatString) || 5;
    const normalizedVatRate = rawVatNumber > 1 ? rawVatNumber / 100 : rawVatNumber;
    const cleanPrice = parseFloat(String(itemData.price || '0').replace('$', '').trim()) || 0;

    const currentStock = Number(
      itemDetail?.totalStock ?? item?.inStock ?? item?.stock ?? 0
    );
    const existingImageUrl = itemDetail?.imageUrl || item?.imageUrl || item?.image || null;

    updateItemMutation.mutate({
      itemId: Number(itemId),
      updateData: {
        itemId: Number(itemId),
        name: itemData.name.trim(),
        categoryId: Number(itemData.categoryId),
        itemType: itemData.type || 'Bought',
        vatRate: normalizedVatRate,
        price: cleanPrice,
        imageUrl: existingImageUrl,
        newStockQuantity: currentStock,
      },
    });
  };

  return (
    <Dialog
      open
      onClose={onClose}
      maxWidth={false}
      aria-labelledby="edit-item-dialog-title"
      slotProps={{
        paper: {
          variant: 'itemFormDialog',
          component: 'form',
          noValidate: true,
          onSubmit: handleSubmit,
        },
      }}
    >
      <AppDialogHeader id="edit-item-dialog-title" title="Edit Item" onClose={onClose} />

      <DialogContent sx={{ p: '24px 28px', overflowY: 'auto' }}>
        {errorMessage && (
          <Box
            sx={{
              backgroundColor: '#fef2f2',
              border: '1px solid #fee2e2',
              borderRadius: '10px',
              padding: '10px 14px',
              color: '#dc2626',
              fontSize: '13.5px',
              fontWeight: 500,
              mb: '16px',
            }}
          >
            {errorMessage}
          </Box>
        )}

        <ImageUploadBox
          id="editItemFileInput"
          imagePreview={imagePreview}
          onImageChange={(url) => {
            setUserModifiedFields((prev) => ({ ...prev, image: true }));
            setImagePreview(url);
          }}
          onImageRemove={() => {
            setUserModifiedFields((prev) => ({ ...prev, image: true }));
            setImagePreview(null);
          }}
          inputRef={fileInputRef}
        />

        <Box className="form-fields">
          <Box>
            <InputLabel htmlFor="editItemName">Name</InputLabel>
            <TextField
              id="editItemName"
              name="name"
              value={itemData.name}
              onChange={handleChange}
              placeholder="enter item name here..."
              size="pill"
              fullWidth
              disabled={updateItemMutation.isPending}
            />
          </Box>

          <Box>
            <InputLabel htmlFor="editItemCategory">Category</InputLabel>
            <Select
              id="editItemCategory"
              name="categoryId"
              value={itemData.categoryId !== '' ? Number(itemData.categoryId) : ''}
              onChange={handleChange}
              displayEmpty
              size="pill"
              fullWidth
              disabled={updateItemMutation.isPending}
              IconComponent={DropdownChevronIcon}
            >
              <MenuItem value="" disabled sx={{ color: colors.placeholderGrey }}>
                Select a Category Name
              </MenuItem>
              {categories.map((cat) => {
                const catId = Number(cat.categoryId ?? cat.id);
                return (
                  <MenuItem key={catId} value={catId}>
                    {cat.categoryName || cat.name}
                  </MenuItem>
                );
              })}
            </Select>
          </Box>

          <Box>
            <InputLabel htmlFor="editItemType">Item Type</InputLabel>
            <Select
              id="editItemType"
              name="type"
              value={itemData.type}
              onChange={handleChange}
              displayEmpty
              size="pill"
              fullWidth
              disabled={updateItemMutation.isPending}
              IconComponent={DropdownChevronIcon}
            >
              <MenuItem value="Home-made">Home-made</MenuItem>
              <MenuItem value="Bought">Bought</MenuItem>
            </Select>
          </Box>

          <Box>
            <InputLabel htmlFor="editItemVat">Vat Rate</InputLabel>
            <TextField
              id="editItemVat"
              name="vatRate"
              value={itemData.vatRate}
              onChange={handleChange}
              type='number'
              placeholder="enter item vat rate here..."
              size="pill"
              fullWidth
              disabled={updateItemMutation.isPending}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end" sx={{ mr: '4px', pointerEvents: 'none' }}>
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Box>

          <Box>
            <InputLabel htmlFor="editItemPrice">Per Item Price</InputLabel>
            <TextField
              id="editItemPrice"
              name="price"
              value={itemData.price}
              onChange={handleChange}
              placeholder="enter per item price here..."
              type='number'
              size="pill"
              fullWidth
              disabled={updateItemMutation.isPending}
              slotProps={{
                input: {
                  endAdornment: (
                    <InputAdornment position="end" sx={{ mr: '4px', pointerEvents: 'none' }}>
                    </InputAdornment>
                  ),
                },
              }}
            />
          </Box>
        </Box>
      </DialogContent>

      <DialogActions disableSpacing>
        <Button variant="cancel" disabled={updateItemMutation.isPending} onClick={onClose}>
          Cancel
        </Button>
        <Button type="submit" variant="submit" disabled={updateItemMutation.isPending}>
          {updateItemMutation.isPending ? 'Saving...' : 'Save Changes'}
        </Button>
      </DialogActions>
    </Dialog>
  );
}

// ─── 5. Delete Item Dialog ───────────────────────────────────────────────────
function DeleteItemDialog({ item, onClose }) {
  const itemId = item?.id ?? item?.itemId;
  const [deleteError, setDeleteError] = useState('');

  const deleteMutation = useDeleteItem({
    onSuccess: () => {
      showToast('success', 'Item deleted successfully');
      onClose();
    },
    onError: (err) => {
      const msg = formatErrorMessage(err, 'Failed to delete item');
      setDeleteError(msg);
      showToast('error', msg);
    },
  });

  const handleConfirm = () => {
    if (deleteMutation.isPending) return;

    if (!itemId) {
      showToast('error', 'Cannot delete item: Missing item ID');
      return;
    }

    setDeleteError('');
    deleteMutation.mutate(Number(itemId));
  };

  return (
    <ConfirmDeleteDialog
      open
      onClose={onClose}
      onConfirm={handleConfirm}
      title="Delete Item"
      description={
        deleteError
          ? deleteError
          : `Are you sure you want to delete "${item?.name || 'this item'}"? This action cannot be undone, and all associated details will be permanently removed.`
      }
      confirmText={deleteMutation.isPending ? 'Deleting...' : 'Delete Item'}
      cancelText="Cancel"
      loading={deleteMutation.isPending}
    />
  );
}

// ─── Main Dispatcher Component (Default Export) ──────────────────────────────
export default function ItemModals({ activeModal, onClose, categories = [] }) {
  if (!activeModal) return null;

  switch (activeModal.type) {
    case 'view':
      return <ViewItemDialog item={activeModal.item} onClose={onClose} />;
    case 'stock':
      return <UpdateStockDialog item={activeModal.item} onClose={onClose} categories={categories} />;
    case 'add':
      return <AddItemDialog onClose={onClose} categories={categories} />;
    case 'edit':
      return <EditItemDialog item={activeModal.item} onClose={onClose} categories={categories} />;
    case 'delete':
      return <DeleteItemDialog item={activeModal.item} onClose={onClose} />;
    default:
      return null;
  }
}