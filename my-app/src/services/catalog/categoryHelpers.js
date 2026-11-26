
export function normalizeWords(str) {
  return (str || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s]/g, ' ')
    .split(/\s+/)
    .filter(Boolean)
    .map((w) => w.replace(/ies$/, 'ie').replace(/s$/, ''));
}

export function getItemCategory(item, categories = []) {
  if (!item || !Array.isArray(categories) || categories.length === 0) return null;

  const catId = item.categoryId ?? item.CategoryId;

  // 1. Direct Category ID match if explicitly set
  if (catId) {
    const matchedById = categories.find((c) => Number(c.categoryId ?? c.id) === Number(catId));
    if (matchedById) return matchedById;
  }

  // 2. Exact item category name match
  const itemCatName = (item.categoryName || item.category || '').toLowerCase().trim();
  if (itemCatName && itemCatName !== 'general' && itemCatName !== 'all items') {
    const exactMatch = categories.find(
      (c) => (c.categoryName || c.name || '').toLowerCase().trim() === itemCatName
    );
    if (exactMatch) return exactMatch;
  }

  // 3. Item category field word match
  const itemCatWords = normalizeWords(item.category || item.categoryName);
  if (itemCatWords.length > 0 && !itemCatWords.includes('general')) {
    for (const c of categories) {
      const cWords = normalizeWords(c.categoryName || c.name);
      for (const cw of cWords) {
        if (cw === 'and' || cw === '&') continue;
        for (const icw of itemCatWords) {
          if (icw === cw || icw.startsWith(cw) || cw.startsWith(icw)) {
            return c;
          }
        }
      }
    }
  }

  // 4. Fallback ONLY if item has NO explicit category: item name word match
  if (!catId && (!itemCatName || itemCatName === 'general')) {
    const itemWords = normalizeWords(item.name);
    for (const c of categories) {
      const cWords = normalizeWords(c.categoryName || c.name);
      for (const cw of cWords) {
        if (cw === 'and' || cw === '&') continue;
        for (const iw of itemWords) {
          if (iw === cw || iw.startsWith(cw) || cw.startsWith(iw)) {
            return c;
          }
        }
      }
    }
  }

  return null;
}

export function isItemInCategory(item, category, allCategories = []) {
  if (!category) return false;
  const targetCatName = (category.name || category.categoryName || '').toLowerCase().trim();
  if (!targetCatName || targetCatName === 'all items') return true;

  const targetId = category.categoryId ?? category.id;
  const itemCatId = item.categoryId ?? item.CategoryId;

  // 1. Direct ID match
  if (targetId !== undefined && itemCatId !== undefined && Number(targetId) === Number(itemCatId)) {
    return true;
  }

  // 2. Direct category name match
  const itemCatName = (item.categoryName || item.category || '').toLowerCase().trim();
  if (itemCatName && itemCatName === targetCatName) {
    return true;
  }

  // 3. When allCategories is supplied, resolve the single best matching category
  if (Array.isArray(allCategories) && allCategories.length > 0) {
    const assignedCat = getItemCategory(item, allCategories);
    if (assignedCat) {
      const assignedId = assignedCat.categoryId ?? assignedCat.id;
      if (targetId !== undefined && assignedId !== undefined) {
        return Number(assignedId) === Number(targetId);
      }
      return (
        (assignedCat.categoryName || assignedCat.name || '').toLowerCase().trim() === targetCatName
      );
    }
  }

  // 4. Fallback word match between target category and item's category name
  if (itemCatName) {
    const targetWords = normalizeWords(targetCatName);
    const itemCatWords = normalizeWords(itemCatName);
    for (const tw of targetWords) {
      if (tw === 'and' || tw === '&') continue;
      for (const icw of itemCatWords) {
        if (icw === tw || icw.startsWith(tw) || tw.startsWith(icw)) return true;
      }
    }
  }

  return false;
}

export function countItemsForCategory(category, items = [], allCategories = []) {
  if (!category || !Array.isArray(items)) return 0;
  return items.filter((item) => isItemInCategory(item, category, allCategories)).length;
}
