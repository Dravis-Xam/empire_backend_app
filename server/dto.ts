export function toPublicProduct(product: any, role?: string) {
  const { cost: _cost, ...customerSafeProduct } = product;
  if (role === "admin" || role === "stock_manager") {
    return product;
  }
  return customerSafeProduct;
}

export function forceClientRole<T extends Record<string, any>>(input: T): T & { role: "client" } {
  return { ...input, role: "client" };
}
