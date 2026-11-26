import {
  getResource,
  postResource,
  putResource,
  deleteResource,
} from '../client/apiService';

export const categoryService = {
  
  getCategories: async (params = {}) => {
    // Only send defined query parameters to keep the request clean
    const queryParameters = {};

    if (params.Page) {
      queryParameters.Page = params.Page;
    }
    if (params.PageSize) {
      queryParameters.PageSize = params.PageSize;
    }
    if (params.Search && params.Search.trim()) {
      queryParameters.Search = params.Search.trim();
    }
    if (params.CategoryId) {
      queryParameters.CategoryId = params.CategoryId;
    }

    return getResource('/Categories', queryParameters);
  },

  getCategory: async (categoryId) => {
    return getResource(`/Categories/${categoryId}`);
  },

  createCategory: async (categoryData) => {
    const payload = {
      categoryName: (categoryData.categoryName || categoryData.name || '').trim(),
      iconUrl: categoryData.iconUrl || null,
    };

    return postResource('/Categories', payload);
  },

  
  updateCategory: async (categoryId, categoryData) => {
    const payload = {
      categoryId: Number(categoryId),
      categoryName: (categoryData.categoryName || categoryData.name || '').trim(),
    };

    return putResource(`/Categories/${categoryId}`, payload);
  },

  deleteCategory: async (categoryId) => {
    return deleteResource(`/Categories/${categoryId}`);
  },
};

export default categoryService;
