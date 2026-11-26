import { useState, useMemo } from 'react';
import {
  Box,
  Card,
  CardMedia,
  Typography,
  IconButton,
  Chip, 
  Stack,
  Button,
  ButtonBase,
  Menu,
  MenuItem,
} from '@mui/material';
import { isItemInCategory } from '../../services/catalog/categoryHelpers';
import { getAssetUrl } from '../../services/client/createApiClient';
import { colors } from '../../context/theme';
import { SearchInput } from '../common-components';

import PlusIcon from '../../assets/image/svgs/plus-thin.svg?react';
import ThreeDotsIcon from '../../assets/image/svgs/three-dots.svg?react';
import ActionViewIcon from '../../assets/image/svgs/action-view-eye.svg?react';
import ActionEditIcon from '../../assets/image/svgs/action-edit-pencil.svg?react';
import ActionCartIcon from '../../assets/image/svgs/action-cart.svg?react';
import ActionDeleteIcon from '../../assets/image/svgs/action-delete-trash.svg?react';
import baguetteImg from '../../assets/image/item-list-images/product-thumb-baguette.jpg';

// Category SVGs
import CatAllItemsIcon from '../../assets/image/svgs/item-list-svg/category-all-items-inactive.svg?react';
import CatBreadsIcon from '../../assets/image/svgs/item-list-svg/category-breads.svg?react';
import CatPastriesIcon from '../../assets/image/svgs/item-list-svg/category-pastries.svg?react';
import CatCakesIcon from '../../assets/image/item-list-images/Cakes-icon.svg?react';
import CatCupcakesIcon from '../../assets/image/svgs/item-list-svg/category-cupcakes.svg?react';
import CatCookiesIcon from '../../assets/image/svgs/item-list-svg/category-cookies.svg?react';
import CatBagelsIcon from '../../assets/image/item-list-images/Bagels & Rolls-icon.svg?react';
import CatDonutsIcon from '../../assets/image/item-list-images/Donuts-icon.svg?react';
import CatPiesIcon from '../../assets/image/item-list-images/Pies & Tarts-icon.svg?react';

// Static fallback categories
const staticCategories = [
  { id: 'cat-all', name: 'All Items', count: '105 items', Icon: CatAllItemsIcon },
  { id: 'cat-breads', name: 'Breads', count: '07 items', Icon: CatBreadsIcon },
  { id: 'cat-pastries', name: 'Pastries', count: '07 items', Icon: CatPastriesIcon },
  { id: 'cat-cakes', name: 'Cakes', count: '07 items', Icon: CatCakesIcon },
  { id: 'cat-cupcakes', name: 'Cupcakes', count: '07 items', Icon: CatCupcakesIcon },
  { id: 'cat-cookies', name: 'Cookies', count: '07 items', Icon: CatCookiesIcon },
  { id: 'cat-bagels', name: 'Bagels & Rolls', count: '07 items', Icon: CatBagelsIcon },
  { id: 'cat-donuts', name: 'Donuts', count: '07 items', Icon: CatDonutsIcon },
  { id: 'cat-pies', name: 'Pies & Tart', count: '07 items', Icon: CatPiesIcon },
];

const categoryIconMap = {
  'all items': CatAllItemsIcon,
  'breads': CatBreadsIcon,
  'pastries': CatPastriesIcon,
  'cakes': CatCakesIcon,
  'cupcakes': CatCupcakesIcon,
  'cookies': CatCookiesIcon,
  'bagels & rolls': CatBagelsIcon,
  'bagels': CatBagelsIcon,
  'donuts': CatDonutsIcon,
  'pies & tart': CatPiesIcon,
  'pies & tarts': CatPiesIcon,
  'brownies': CatCookiesIcon,
  'brownies1': CatCookiesIcon,
  'sea food': CatBreadsIcon,
};

// ── Item More Options Menu (Sub-component) ──────────────────────────────────
const menuItemSx = {
  fontSize: '0.8125rem',
  fontWeight: 500,
  borderRadius: '8px',
  color: '#596279',
  backgroundColor: 'transparent',
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  padding: '8px 12px',
  margin: '2px 0',
  transition: 'all 0.15s ease',
  cursor: 'pointer',
  '& svg': { color: 'inherit', flexShrink: 0 },
  '& svg path, & path': { fill: 'currentColor', transition: 'fill 0.15s ease' },
  '&:hover': {
    backgroundColor: '#fbeeec !important',
    color: '#DB5942 !important',
    '& svg path, & path': { fill: '#DB5942 !important' },
    '& .menu-item-text': { color: '#DB5942 !important' },
  },
  '&:active, &.active, &.Mui-selected': {
    backgroundColor: '#DB5942 !important',
    color: '#ffffff !important',
    borderRadius: '8px !important',
    '& svg path, & path': { fill: '#ffffff !important' },
    '& .menu-item-text': { color: '#ffffff !important' },
  },
};

function ItemMoreOptionsMenu({ anchorEl, open, onClose, onView, onEdit, onUpdateStock, onDelete }) {
  return (
    <Menu
      anchorEl={anchorEl}
      open={open}
      onClose={onClose}
      anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
      transformOrigin={{ vertical: 'top', horizontal: 'right' }}
      slotProps={{
        backdrop: {
          sx: {
            backgroundColor: 'transparent !important',
            backdropFilter: 'none !important',
            WebkitBackdropFilter: 'none !important',
          },
        },
        paper: {
          sx: {
            mt: '6px',
            minWidth: '155px',
            p: '6px 8px',
            borderRadius: '12px',
            boxShadow: '0 8px 24px rgba(7, 20, 55, 0.12)',
            border: '1px solid #f1f4f9',
          },
        },
      }}
    >
      <MenuItem onClick={() => { onView(); onClose(); }} sx={menuItemSx}>
        <ActionViewIcon width={15} height={12} />
        <Typography component="span" className="menu-item-text">View Details</Typography>
      </MenuItem>

      <MenuItem onClick={() => { onClose(); onEdit(); }} sx={menuItemSx}>
        <ActionEditIcon width={15} height={15} />
        <Typography component="span" className="menu-item-text">Edit Item</Typography>
      </MenuItem>

      <MenuItem onClick={() => { onClose(); onUpdateStock(); }} sx={menuItemSx}>
        <ActionCartIcon width={15} height={15} />
        <Typography component="span" className="menu-item-text">Update Stock</Typography>
      </MenuItem>

      <MenuItem onClick={() => { onClose(); onDelete(); }} sx={menuItemSx}>
        <ActionDeleteIcon width={15} height={15} />
        <Typography component="span" className="menu-item-text">Delete Item</Typography>
      </MenuItem>
    </Menu>
  );
}

// ── Item Card (Sub-component) ────────────────────────────────────────────────
function ItemCard({ item, onOpenModal }) {
  const [anchorEl, setAnchorEl] = useState(null);
  const isMenuOpen = Boolean(anchorEl);

  const handleMenuClick = (e) => {
    e.stopPropagation();
    setAnchorEl(e.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const rawType = String(item.type || item.itemType || '').toLowerCase();
  const isBought = rawType.includes('bought');
  const badgeLabel = isBought ? 'Bought' : 'Home-made';
  const badgeIcon = isBought ? '📦' : '👩‍🍳';

  return (
    <Card
      variant="itemCard"
      elevation={0}
      sx={{
        flex: {
          xs: '0 0 100%',
          sm: '0 0 calc((100% - 15px) / 2)',
          md: '0 0 calc((100% - 30px) / 3)',
          lg: '0 0 calc((100% - 45px) / 4)',
          xl: '0 0 calc((100% - 45px) / 4)',
        },
      }}
    >
      {/* Image & Type Badge */}
      <Box
        sx={{
          position: 'relative',
          width: '100%',
          height: '108px',
          borderRadius: '12px !important',
          overflow: 'hidden',
          backgroundColor: '#f8fafc',
        }}
      >
        <CardMedia
          component="img"
          image={item.image || baguetteImg}
          alt={item.name}
          onError={(e) => {
            e.currentTarget.src = baguetteImg;
          }}
          sx={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            display: 'block',
            borderRadius: '12px !important',
          }}
        />

        <Box
          sx={{
            position: 'absolute',
            bottom: '8px',
            left: '8px',
            zIndex: 2,
            display: 'inline-flex',
            alignItems: 'center',
            gap: '4px',
            backgroundColor: isBought ? 'rgba(130, 85, 45, 0.6) !important' : 'rgba(45, 65, 55, 0.52) !important',
            backdropFilter: 'blur(16px)',
            WebkitBackdropFilter: 'blur(16px)',
            borderRadius: '100px',
            padding: '3px 10px',
            color: '#ffffff',
            fontSize: '11px',
            fontWeight: 500,
            lineHeight: 1.2,
            userSelect: 'none',
          }}
        >
          <Box component="span" sx={{ fontSize: '11px', display: 'inline-block', lineHeight: 1 }}>
            {badgeIcon}
          </Box>
          <Box component="span" sx={{ fontSize: '11px', fontWeight: 500, lineHeight: 1 }}>
            {badgeLabel}
          </Box>
        </Box>
      </Box>

      {/* Title & More Menu */}
      <Stack
        direction="row"
        sx={{
          justifyContent: 'space-between',
          alignItems: 'center',
          mt: '10px !important',
          px: '6px',
        }}
      >
        <Typography
          sx={{
            fontSize: '16px',
            fontWeight: 700,
            color: 'text.primary',
            lineHeight: 1.3,
            margin: 0,
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            pr: '8px',
          }}
        >
          {item.name}
        </Typography>

        <IconButton
          onClick={handleMenuClick}
          size="small"
          aria-label="More options"
          aria-expanded={isMenuOpen}
          title="More options"
          color="moreDots"
          className={isMenuOpen ? 'active' : ''}
          disableRipple
          sx={{
            width: '28px',
            height: '28px',
            borderRadius: '8px',
            background: isMenuOpen
              ? 'radial-gradient(56.52% 67.39% at 22.83% 22.83%, #FFC2B7 0%, #DB5942 67.68%, #D5482F 100%) !important'
              : '#edf0f7',
            color: isMenuOpen ? '#ffffff !important' : '#071437',
            transition: 'all 0.15s ease',
            '& svg path, & path': {
              fill: isMenuOpen ? '#ffffff !important' : 'currentColor',
              transition: 'fill 0.15s ease',
            },
            '&:hover': {
              backgroundColor: isMenuOpen ? '#DB5942 !important' : '#ffe0d4 !important',
              color: isMenuOpen ? '#ffffff !important' : '#DB5942 !important',
              '& svg path, & path': { fill: '#DB5942 !important' },
            },
            '&:active, &.active': {
              backgroundColor: '#DB5942 !important',
              color: '#ffffff !important',
              borderRadius: '8px !important',
              '& svg path, & path': { fill: '#ffffff !important' },
            },
          }}
        >
          <ThreeDotsIcon width={14} height={14} style={{ color: 'currentColor', flexShrink: 0 }} />
        </IconButton>
      </Stack>

      {/* In Stock Badge & Price */}
      <Stack
        direction="row"
        sx={{
          justifyContent: 'space-between',
          alignItems: 'center',
          mt: '8px !important',
          mb: '6px !important',
          px: '6px',
        }}
      >
        <Chip
          variant="inStock"
          label={`In Stock: ${item.inStock ?? item.stock ?? 0}`}
          sx={{
            padding: '4px 6px',
            '& .MuiChip-label': { padding: '0 6px' },
          }}
        />

        <Typography
          sx={{
            color: 'text.priceOrange',
            fontSize: '18px',
            fontWeight: 700,
            lineHeight: 1,
            margin: 0,
          }}
        >
          ${Number(item.price).toFixed(2)}
        </Typography>
      </Stack>

      {/* Options Menu */}
      <ItemMoreOptionsMenu
        anchorEl={anchorEl}
        open={isMenuOpen}
        onClose={handleMenuClose}
        onView={() => onOpenModal({ type: 'view', item })}
        onEdit={() => onOpenModal({ type: 'edit', item })}
        onUpdateStock={() => onOpenModal({ type: 'stock', item })}
        onDelete={() => onOpenModal({ type: 'delete', item })}
      />
    </Card>
  );
}

// ── Category Tabs (Sub-component) ───────────────────────────────────────────
function CategoryTabsBar({ items = [], categories = [], selectedCategory, onSelectCategory }) {
  const handleWheel = (e) => {
    if (e.deltaY !== 0) {
      e.currentTarget.scrollLeft += e.deltaY;
    }
  };

  const displayTabs = useMemo(() => {
    if (categories.length === 0) return staticCategories;

    const allTab = {
      id: 'cat-all',
      name: 'All Items',
      count: `${items.length} items`,
      Icon: CatAllItemsIcon,
    };

    const dynamicTabs = categories.map((cat) => {
      const lowerName = (cat.categoryName || cat.name || '').toLowerCase();
      const matchedIcon = categoryIconMap[lowerName] || CatBreadsIcon;
      const catObj = {
        name: cat.categoryName || cat.name,
        categoryId: cat.categoryId || cat.id,
        id: cat.categoryId || cat.id,
      };
      const matchingCount = items.filter((item) => isItemInCategory(item, catObj, categories)).length;

      return {
        id: `cat-${cat.categoryId || cat.id}`,
        name: cat.categoryName || cat.name,
        count: `${matchingCount} items`,
        Icon: matchedIcon,
        iconUrl: cat.iconUrl,
      };
    });

    return [allTab, ...dynamicTabs];
  }, [categories, items]);

  return (
    <Stack
      direction="row"
      spacing="12px"
      useFlexGap
      onWheel={handleWheel}
      sx={{
        overflowX: 'auto',
        overflowY: 'hidden',
        flexWrap: 'nowrap',
        WebkitOverflowScrolling: 'touch',
        scrollBehavior: 'smooth',
        pb: '4px',
        mb: '16px',
        scrollbarWidth: 'none',
        msOverflowStyle: 'none',
        '&::-webkit-scrollbar': { display: 'none !important', height: 0, width: 0 },
      }}
    >
      {displayTabs.map((cat) => {
        const isActive = selectedCategory.toLowerCase() === cat.name.toLowerCase();
        const CategoryIcon = cat.Icon;

        return (
          <ButtonBase
            key={cat.id}
            disableRipple
            onClick={() => onSelectCategory(cat.name)}
            sx={{
              flex: { xs: '0 0 140px', sm: '0 0 140px', md: '0 0 calc((100% - 72px) / 7)' },
              width: { xs: '140px', sm: '140px', md: 'calc((100% - 72px) / 7)' },
              minWidth: { xs: '140px', sm: '140px', md: 'calc((100% - 72px) / 7)' },
              maxWidth: { md: 'calc((100% - 72px) / 7)' },
              boxSizing: 'border-box',
              flexShrink: 0,
              backgroundColor: isActive ? 'transparent' : colors.white,
              background: isActive
                ? 'linear-gradient(270deg, rgba(251, 119, 18, 0.12) 0%, rgba(129, 0, 84, 0.12) 100%) !important'
                : colors.white,
              borderRadius: '16px',
              padding: { xs: '8px 8px', sm: '10px 10px', lg: '10px 12px' },
              cursor: 'pointer',
              userSelect: 'none',
              transition: 'all 0.2s ease-in-out',
              display: 'flex',
              justifyContent: 'flex-start',
              alignItems: 'center',
              textAlign: 'left',
              gap: { xs: '6px', sm: '8px', lg: '10px' },
              border: isActive ? '1px solid rgba(251, 119, 18, 0.2)' : '1px solid transparent',
              overflow: 'hidden',
              '&:hover': {
                '& .category-icon-box': { backgroundColor: colors.accent },
                '& .category-icon-img': { filter: 'brightness(0) invert(1)' },
                '& .category-title': { color: colors.accent },
              },
            }}
          >
            <Stack
              className="category-icon-box"
              sx={{
                alignItems: 'center',
                justifyContent: 'center',
                width: '40px',
                height: '40px',
                borderRadius: '10px',
                backgroundColor: isActive ? colors.accent : colors.whiteLight,
                flexShrink: 0,
                transition: 'all 0.2s ease-in-out',
              }}
            >
              {cat.iconUrl ? (
                <Box
                  component="img"
                  src={getAssetUrl(cat.iconUrl)}
                  alt={cat.name}
                  className="category-icon-img"
                  sx={{
                    width: '24px',
                    height: '24px',
                    objectFit: 'contain',
                    flexShrink: 0,
                    display: 'block',
                    filter: isActive ? 'brightness(0) invert(1)' : 'none',
                    transition: 'filter 0.2s ease-in-out',
                  }}
                />
              ) : (
                <Box
                  component={CategoryIcon}
                  className="category-icon-img"
                  width={24}
                  height={24}
                  aria-hidden="true"
                  sx={{
                    width: '24px',
                    height: '24px',
                    flexShrink: 0,
                    display: 'block',
                    filter: isActive ? 'brightness(0) invert(1)' : 'none',
                    transition: 'filter 0.2s ease-in-out',
                  }}
                />
              )}
            </Stack>

            <Stack sx={{ minWidth: 0, overflow: 'hidden' }}>
              <Typography
                className="category-title"
                sx={{
                  fontSize: { xs: '0.75rem', sm: '0.8125rem', lg: '0.84375rem' },
                  fontWeight: 700,
                  color: isActive ? colors.accent : 'text.primary',
                  whiteSpace: 'nowrap',
                  textOverflow: 'ellipsis',
                  overflow: 'hidden',
                  lineHeight: 1.25,
                  transition: 'color 0.2s ease-in-out',
                }}
              >
                {cat.name}
              </Typography>
              <Typography
                sx={{
                  fontSize: '0.71875rem',
                  color: 'text.secondary',
                  whiteSpace: 'nowrap',
                  lineHeight: 1.2,
                }}
              >
                {cat.count}
              </Typography>
            </Stack>
          </ButtonBase>
        );
      })}
    </Stack>
  );
}

// ── Action Bar (Sub-component) ──────────────────────────────────────────────
function ActionBar({ searchQuery, onSearchChange, onAddNewItem }) {
  return (
    <Stack
      direction="row"
      spacing="8px"
      useFlexGap
      sx={{
        justifyContent: 'space-between',
        alignItems: 'center',
        flexWrap: 'wrap',
        width: '100%',
        mb: '16px',
      }}
    >
      <SearchInput
        value={searchQuery}
        onChange={onSearchChange}
        placeholder="Start typing to search"
        iconColor={colors.lightGrey}
        wrapperSx={{
          width: { xs: '100%', md: '368px' },
          flexGrow: { xs: 1, md: 0 },
        }}
        sx={{
          '& .MuiOutlinedInput-root': {
            height: '48px',
            paddingLeft: '14px',
            paddingRight: '18px',
            backgroundColor: colors.white,
            borderRadius: '50px !important',
            transition: 'border-color 0.2s ease, border-width 0.2s ease, background-color 0.2s ease',
            '& fieldset': {
              borderColor: colors.borderLight,
              borderWidth: '1.5px',
              transition: 'border-color 0.2s ease, border-width 0.2s ease',
            },
            '&:hover': {
              backgroundColor: '#fffdfcff',
              '& fieldset': {
                borderColor: '#FFE0D4 !important',
                borderWidth: '2px !important',
              },
            },
            '&.Mui-focused': {
              backgroundColor: '#fffdfcff',
              boxShadow: 'none',
              '& fieldset': {
                borderColor: '#FFE0D4 !important',
                borderWidth: '2px !important',
              },
            },
          },
        }}
      />

      <Button
        variant="submit"
        onClick={onAddNewItem}
        startIcon={<PlusIcon width={16} height={16} style={{ color: '#ffffff', flexShrink: 0 }} />}
        sx={{
          padding: '0 24px',
          height: { xs: '42px', sm: '48px' },
          fontSize: '0.84375rem',
          fontWeight: 600,
          width: { xs: '100%', md: 'auto' },
          flexGrow: { xs: 1, md: 0 },
        }}
      >
        Add New Item
      </Button>
    </Stack>
  );
}

// ── Main ItemListGrid (Default Export) ───────────────────────────────────────
export default function ItemListGrid({
  items = [],
  categories = [],
  isLoading = false,
  onOpenModal,
}) {
  // Local state 1: Category filter
  const [selectedCategory, setSelectedCategory] = useState('All Items');
  // Local state 2: Search input query
  const [searchQuery, setSearchQuery] = useState('');

  // Combined client-side filtering (zero context dependency, zero lag)
  const filteredItems = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return items.filter((item) => {
      const matchesSearch =
        !query ||
        item.name.toLowerCase().includes(query) ||
        item.code.toLowerCase().includes(query);

      const targetCategoryObj =
        selectedCategory.toLowerCase() === 'all items'
          ? { name: 'All Items' }
          : categories.find(
              (c) => (c.name || c.categoryName || '').toLowerCase() === selectedCategory.toLowerCase()
            ) || { name: selectedCategory };

      const matchesCat = isItemInCategory(
        item,
        targetCategoryObj,
        categories
      );

      return matchesSearch && matchesCat;
    });
  }, [items, searchQuery, selectedCategory, categories]);

  return (
    <Box sx={{ width: '100%', boxSizing: 'border-box' }}>
      {/* ── Category Tabs Bar ── */}
      <CategoryTabsBar
        items={items}
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      {/* ── Main Items Container ── */}
      <Box
        sx={{
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          border: '1px solid #f1f4f9',
          padding: { xs: '12px 10px', sm: '20px' },
          display: 'flex',
          flexDirection: 'column',
          gap: '16px',
          width: '100%',
          boxSizing: 'border-box',
        }}
      >
        {/* Action Bar (Search & + Add New Item) */}
        <ActionBar
          searchQuery={searchQuery}
          onSearchChange={(e) => setSearchQuery(e.target.value)}
          onAddNewItem={() => onOpenModal({ type: 'add' })}
        />

        {/* Grid List */}
        {isLoading && filteredItems.length === 0 ? (
          <Stack sx={{ alignItems: 'center', justifyContent: 'center', minHeight: '260px', width: '100%' }}>
            <Typography sx={{ fontSize: '1.1rem', fontWeight: 600, color: 'text.secondary' }}>
              Loading items...
            </Typography>
          </Stack>
        ) : filteredItems.length === 0 ? (
          <Stack sx={{ alignItems: 'center', justifyContent: 'center', minHeight: '260px', width: '100%' }}>
            <Typography sx={{ fontSize: '1.1rem', fontWeight: 600, color: 'text.secondary' }}>
              No items found matching your criteria.
            </Typography>
          </Stack>
        ) : (
          <Stack
            direction="row"
            spacing="15px"
            useFlexGap
            sx={{
              flexWrap: 'wrap',
              maxHeight: 'calc(100vh - 280px)',
              overflowY: 'auto',
              pr: '4px',
              scrollbarWidth: 'thin',
              scrollbarColor: 'rgba(0,0,0,0.15) transparent',
              '&::-webkit-scrollbar': { height: '6px', width: '6px' },
              '&::-webkit-scrollbar-track': { background: 'transparent' },
              '&::-webkit-scrollbar-thumb': { background: 'rgba(0, 0, 0, 0.15)', borderRadius: '4px' },
            }}
          >
            {filteredItems.map((item) => (
              <ItemCard key={item.id} item={item} onOpenModal={onOpenModal} />
            ))}
          </Stack>
        )}
      </Box>
    </Box>
  );
}
