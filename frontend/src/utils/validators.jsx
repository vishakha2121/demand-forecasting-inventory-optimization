export const validateProduct = (product) => {
  const errors = {};
  if (!product.name) errors.name = 'Product name required';
  if (!product.sku) errors.sku = 'SKU required';
  if (product.unit_price < 0) errors.price = 'Price cannot be negative';
  return { isValid: Object.keys(errors).length === 0, errors };
};