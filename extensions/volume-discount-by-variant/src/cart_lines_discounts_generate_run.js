const TARGET_VARIANT_ID = "gid://shopify/ProductVariant/49839553282394";
const DISCOUNT_PERCENTAGE = 5.0;
const MIN_QUANTITY = 2;

export function cartLinesDiscountsGenerateRun(input) {
  const discounts = [];

  for (const line of input.cart.lines) {
    if (line.quantity < MIN_QUANTITY) continue;

    const merchandise = line.merchandise;
    if (merchandise.__typename !== "ProductVariant") continue;

    // MODO DESARROLLO: por variantId
    const matches = merchandise.id === TARGET_VARIANT_ID;

    // MODO PRODUCCIÓN: por SKU
    // const TARGET_SKU = "TU-SKU-AQUI";
    // const matches = merchandise.sku === TARGET_SKU;

    if (!matches) continue;

    discounts.push({
      message: `${DISCOUNT_PERCENTAGE}% descuento por volumen (≥${MIN_QUANTITY} uds.)`,
      targets: [{ cartLine: { id: line.id } }],
      value: {
        percentage: { value: DISCOUNT_PERCENTAGE },
      },
    });
  }

  return {
    discounts,
    discountApplicationStrategy: "FIRST",
  };
}
