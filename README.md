# Volume Discount by Reference

App de Shopify que aplica un descuento por volumen cuando el carrito contiene varias unidades de productos con la **misma referencia (SKU)**, aunque estén repartidas en variantes o líneas de carrito distintas.

## Cómo funciona

1. La función de descuento agrupa todas las líneas del carrito por SKU (referencia).
2. Suma las cantidades de cada grupo. Si esa suma alcanza la **cantidad mínima** configurada, aplica un **descuento en porcentaje** sobre todas las líneas de ese grupo.
3. Si un grupo no llega a la cantidad mínima, no se le aplica ningún descuento.
4. El descuento es de tipo "product" (afecta al precio de los productos, no al envío ni al pedido completo).

Código de la lógica: [cart_lines_discounts_generate_run.js](extensions/volume-discount-by-variant/src/cart_lines_discounts_generate_run.js)

## Configuración

Desde el Admin de Shopify, al configurar el descuento, el comerciante puede ajustar dos valores:

- **Cantidad mínima** (`minQuantity`): unidades mínimas de la misma referencia para activar el descuento. Valor por defecto: 2.
- **Porcentaje** (`percentage`): porcentaje de descuento aplicado. Valor por defecto: 5%.

Estos valores se guardan en un metafield de la app y se leen desde la función cada vez que se recalcula el carrito.

Interfaz de configuración: [DiscountFunctionSettings.jsx](extensions/volume-discount-settings/src/DiscountFunctionSettings.jsx)

## Estructura del proyecto

- `extensions/volume-discount-by-variant`: función del descuento (lógica que decide cuándo y cuánto descontar).
- `extensions/volume-discount-settings`: extensión de UI que se muestra en el Admin para configurar `minQuantity` y `percentage`.

## Desarrollo local

Requiere Node.js y una cuenta de partner de Shopify con una tienda de desarrollo para pruebas.

```shell
npm run dev
```

Esto conecta con el Shopify CLI, abre la app en tu tienda de desarrollo y permite editar tanto la función como la UI de configuración con recarga en caliente.
