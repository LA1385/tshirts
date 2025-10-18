# T-Shirt Price Calculator (`scripts.js`)

This JavaScript file powers the **T-shirt online quotation tool** on the webpage. It dynamically calculates the total price of a t-shirt order and updates the product display based on user selections for quantity, color, quality, and style.

## Functionality Overview

The script listens for changes in the user selection fields and updates the **Order details** and **Total Price** accordingly.

### 1. Product Data (`products` Object)

A nested object, `products`, stores the base unit price and corresponding photo path for t-shirts based on **Color** (`white`, `colored`) and **Style** (`plain`, `printed`).

| Color | Style | Unit Price | Photo Path |
| :---: | :---: | :---: | :---: |
| `white` | `plain` | $5.12 | `img/v-white.jpg` |
| `white` | `printed` | $8.95 | `img/v-white-personalized.jpg` |
| `colored` | `plain` | $6.04 | `img/v-color.jpg` |
| `colored` | `printed` | $9.47 | `img/v-color-personalized.png` |

---

### 2. Core Logic

The calculation logic is split into two primary functions: `calculateBasicPrice()` and `calculateHighPrice()`.

#### Quality Pricing

* **Basic Quality (q150):** Uses the unit prices defined in the `products` object.
* **High Quality (q190):** The unit price is increased by **12%** before any quantity discounts are applied. This is handled within the `calculateHighPrice` function.

#### Quantity Discounts

Both quality price calculation functions apply the following tiered discounts to the order **total**:

| Quantity | Discount |
| :---: | :---: |
| $\ge 1,000$ units | **20%** |
| $\ge 500$ units | **12%** |
| $\ge 100$ units | **5%** |

---

### 3. Dynamic Updates

The script handles events for all input fields to immediately update the displayed results:

| Element ID / Class | Event Handled | Action Triggered |
| :---: | :---: | :---: |
| `white`, `colored` | `click` | Updates color state, product image, and recalculates price. |
| `q150`, `q190` | `click` | Updates quality state, text (`#result-quality`), and recalculates price. |
| `style` | `onchange` | Updates style state and product image, and recalculates price. |
| `quantity` | `onchange` | Updates quantity state (`#result-quantity`) and recalculates price. |

**Output:** The final selected options (Style, Quality, Color, Quantity) are displayed in the `#product-description` area, and the calculated total is displayed in the `#total-price` element. The product image (`#photo-product`) is also updated to reflect the chosen color and style.