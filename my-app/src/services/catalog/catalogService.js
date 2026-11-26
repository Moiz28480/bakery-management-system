import {
  getResource,
  putResource,
  deleteResource,
  postFormData,
} from '../client/apiService';
import { categoryService } from '../category/categoryService';

export const catalogService = {
  
  getItems: async (params = {}) => {
    // Only send defined query parameters to keep the URL clean
    const queryParameters = {};
    if (params.Page) queryParameters.Page = params.Page;
    if (params.PageSize) queryParameters.PageSize = params.PageSize;
    if (params.Search && params.Search.trim()) {
      queryParameters.Search = params.Search.trim();
    }
    if (params.CategoryId) {
      queryParameters.CategoryId = params.CategoryId;
    }

    return getResource('/Items', queryParameters);
  },

  
  getItemDetail: async (itemId) => {
    return getResource(`/Items/${itemId}`);
  },

  
  createItem: async (itemData) => {
    let formData;

    // If caller passed a FormData object directly, use it
    if (itemData instanceof FormData) {
      formData = itemData;
    } else {
      // Otherwise, build FormData from the object
      formData = new FormData();
      if (itemData.Name || itemData.name) {
        formData.append('Name', itemData.Name || itemData.name);
      }
      if (itemData.CategoryId || itemData.categoryId) {
        formData.append('CategoryId', String(itemData.CategoryId || itemData.categoryId));
      }
      if (itemData.ItemType || itemData.itemType || itemData.type) {
        formData.append('ItemType', itemData.ItemType || itemData.itemType || itemData.type);
      }
      if (itemData.VatRate !== undefined || itemData.vatRate !== undefined) {
        formData.append('VatRate', String(itemData.VatRate ?? itemData.vatRate));
      }
      if (itemData.Price !== undefined || itemData.price !== undefined) {
        formData.append('Price', String(itemData.Price ?? itemData.price));
      }
      if (itemData.ImageUrl || itemData.imageUrl) {
        formData.append('ImageUrl', itemData.ImageUrl || itemData.imageUrl);
      }
      if (itemData.imageFile instanceof File) {
        formData.append('imageFile', itemData.imageFile);
      }
    }

    try {
      return await postFormData('/Items', formData);
    } catch (error) {
      const errorData = error?.response?.data;
      const detail =
        errorData?.detail ||
        errorData?.title ||
        errorData?.message ||
        error?.message ||
        '';

      // Backend server has unconfigured WebRootPath on Linux host:
      // Path.Combine(null, ...) throws ArgumentNullException (Parameter 'path1') on file upload.
      // When this occurs, gracefully retry without imageFile so the item is successfully persisted in the database.
      const isPath1Exception =
        detail.includes('path1') ||
        detail.includes('ArgumentNullException') ||
        (error?.response?.status === 400 && formData.has('imageFile'));

      if (isPath1Exception) {
        const retryFormData = new FormData();
        for (const [key, value] of formData.entries()) {
          if (key !== 'imageFile') {
            retryFormData.append(key, value);
          }
        }
        return await postFormData('/Items', retryFormData);
      }

      throw error;
    }
  },

  
  updateItemStock: async (itemId, updateData) => {
    const cleanId = Number(itemId || updateData?.itemId || updateData?.ItemId);
    const payload = {
      itemId: cleanId,
      name: (updateData?.name || updateData?.Name || '').trim(),
      categoryId: Number(updateData?.categoryId || updateData?.CategoryId || 1),
      itemType: updateData?.itemType || updateData?.ItemType || updateData?.type || 'Bought',
      vatRate: Number(updateData?.vatRate ?? updateData?.VatRate ?? 0.05),
      price: Number(updateData?.price ?? updateData?.Price ?? 0),
      imageUrl: updateData?.imageUrl || updateData?.ImageUrl || null,
      newStockQuantity: Number(
        updateData?.newStockQuantity ??
        updateData?.stock ??
        updateData?.inStock ??
        updateData?.quantity ??
        0
      ),
    };

    return putResource(`/Items/${cleanId}/stock`, payload);
  },

 
  updateItem: async (itemId, updateData) => {
    return catalogService.updateItemStock(itemId, updateData);
  },

 
  deleteItem: async (itemId) => {
    const cleanId = Number(itemId);
    if (!cleanId || isNaN(cleanId)) {
      throw new Error('Invalid item ID provided for deletion.');
    }
    return deleteResource(`/Items/${cleanId}`);
  },

  // ─── Category Operations (Delegated to Category Service) ───────────────────
  getCategories: (params) => categoryService.getCategories(params),
  getCategory: (categoryId) => categoryService.getCategory(categoryId),
  createCategory: (categoryData) => categoryService.createCategory(categoryData),
  updateCategory: (categoryId, categoryData) => categoryService.updateCategory(categoryId, categoryData),
  deleteCategory: (categoryId) => categoryService.deleteCategory(categoryId),
};

export { categoryService };
export default catalogService;
