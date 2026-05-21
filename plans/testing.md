# HobbyHatch Test Cases

## 1. Global Navigation (Navbar)
| ID | Test Case | Expected Result | Status |
|----|-----------|-----------------|--------|
| NAV-01 | Click Logo | Navigate to Home (`/`) | [ ] |
| NAV-02 | Click BROWSE | Navigate to Products (`/products`) | [ ] |
| NAV-03 | Click CATEGORIES | Navigate to Products (`/products`) | [ ] |
| NAV-04 | Click SELL | Navigate to Seller Dashboard (`/sell`) | [ ] |
| NAV-05 | Click Cart Icon | Navigate to Shopping Cart (`/cart`) | [ ] |
| NAV-06 | Click LOGIN | Open Auth Modal | [ ] |

## 2. Landing Page (`/`)
| ID | Test Case | Expected Result | Status |
|----|-----------|-----------------|--------|
| HM-01 | Click "Browse Inventory" | Navigate to Products (`/products`) | [ ] |
| HM-02 | Click "Custom Request" | Navigate to Product Detail | [ ] |
| HM-03 | Click Featured Card | Navigate to Product Detail | [ ] |

## 3. Product Browsing (`/products`)
| ID | Test Case | Expected Result | Status |
|----|-----------|-----------------|--------|
| PR-01 | Search for "PCB" | Filter list to matching items | [ ] |
| PR-02 | Click Category "Robotics" | Filter list to Robotics items | [ ] |
| PR-03 | Click "ADD TO CART" on Card | Item added to cart, notification shown | [ ] |
| PR-04 | Click Product Card | Navigate to Product Detail (`/products/[id]`) | [ ] |

## 4. Product Detail (`/products/[id]`)
| ID | Test Case | Expected Result | Status |
|----|-----------|-----------------|--------|
| DT-01 | Click "ADD TO CART" | Item added to cart | [ ] |
| DT-02 | Click Breadcrumb "PRODUCTS" | Navigate back to `/products` | [ ] |

## 5. Shopping Cart (`/cart`)
| ID | Test Case | Expected Result | Status |
|----|-----------|-----------------|--------|
| CT-01 | Increase/Decrease Qty | Subtotal and Total updated | [ ] |
| CT-02 | Click Trash Icon | Item removed from cart | [ ] |
| CT-03 | Click "PROCEED TO CHECKOUT" | Navigate to `/checkout` | [ ] |

## 6. Checkout (`/checkout`)
| ID | Test Case | Expected Result | Status |
|----|-----------|-----------------|--------|
| CH-01 | Fill Shipping Form | Input accepted | [ ] |
| CH-02 | Click "CONFIRM & DEPLOY" | Navigate to `/order-success` | [ ] |

## 7. Seller Dashboard (`/sell`)
| ID | Test Case | Expected Result | Status |
|----|-----------|-----------------|--------|
| SL-01 | Click "ADD NEW PRODUCT" | Navigate to `/sell/new` | [ ] |
| SL-02 | Click Edit Icon | (Future) Open edit form | [ ] |

## 8. Add Product (`/sell/new`)
| ID | Test Case | Expected Result | Status |
|----|-----------|-----------------|--------|
| AD-01 | Click "CANCEL" | Navigate back to `/sell` | [ ] |
| AD-02 | Click "PUBLISH LISTING" | Product "added" (mocked), navigate back to `/sell` | [ ] |
