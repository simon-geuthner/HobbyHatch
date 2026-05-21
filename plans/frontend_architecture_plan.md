# Frontend Architecture Plan for HobbyHatch

## Objective
To design a modern, minimalistic, intuitive, and polished frontend for the HobbyHatch application, focusing on seamless user flow and practicality.

## 1. Frontend Architecture Option
**Single-Page Application (SPA)** using **Next.js**.
*   **Rationale**: Next.js (built on React) provides a powerful framework for building interactive SPAs. It offers features like Server-Side Rendering (SSR) or Static Site Generation (SSG) to mitigate initial load time and SEO challenges, while delivering a fluid, app-like user experience. It supports a component-based architecture and has excellent developer experience.

## 2. Frontend Framework/Library & Styling
**Framework**: Next.js
**UI Component Library / Styling Framework**: Chakra UI (recommended) or Tailwind CSS
*   **Rationale (Chakra UI)**: Simple, modular, and accessible component library that facilitates rapid development of beautiful and responsive UIs with a polished, minimalistic aesthetic. It aligns well with the desired "modern but minimalistic" front-end with a "polished look and feel" that is "intuitive and easy to use." It helps in rapidly building beautiful and responsive UIs with minimal effort on custom CSS.
*   **Rationale (Tailwind CSS)**: A utility-first CSS framework offering unparalleled flexibility and control over design, leading to highly polished and unique looks, excellent for achieving minimalistic designs.

## 3. Key Frontend Components and Their Responsibilities

**1. Layout Components (Global Structure)**
*   **`Layout`**: Wraps the entire application, providing a consistent structure including `Navbar`, `Footer`, and potentially a `Sidebar`.
*   **`Navbar`**: Contains navigation links (Home, Categories, My Account, Cart), search bar, and user authentication status (Login/Signup/Logout).
*   **`Footer`**: Displays copyright information, links to legal pages, and social media.

**2. Authentication Components**
*   **`AuthModal`**: A modal component for user login and registration forms.
*   **`ProfileDropdown`**: Displays user's name/avatar and provides links to profile, dashboard (for sellers), and logout.

**3. Product Management Components (For Sellers)**
*   **`ProductForm`**: Allows sellers to add new products or edit existing ones, including fields for name, description, price, quantity, categories, and variants.
*   **`SellerDashboard`**: Overview for sellers to view their listed products, pending orders, sales analytics, and quick links to manage inventory.
*   **`ProductManagementTable`**: Displays a list of a seller's products with options to edit, delete, or mark as "coming soon."
*   **`OrderList`**: Displays incoming orders for sellers, with status updates (e.g., pending, in-progress, shipped).

**4. Product Browsing Components (For Customers)**
*   **`ProductCard`**: Displays a single product with image, name, price, and a "View Details" or "Add to Cart" button.
*   **`ProductGrid`**: Arranges multiple `ProductCard` components in a grid layout, often with pagination.
*   **`ProductDetail`**: Shows detailed information about a single product, including multiple images, full description, price, available quantity, variant selection, "Add to Cart" button, and "Made-to-Order" option if stock is zero.
*   **`CategoryFilter`**: Allows users to filter products by category.
*   **`SearchInput`**: Component for searching products.

**5. Shopping Cart & Checkout Components**
*   **`ShoppingCartIcon`**: A small icon (e.g., in the Navbar) showing the number of items in the cart.
*   **`ShoppingCartPage`**: Displays items in the cart, allows quantity adjustments, removal of items, and proceeds to checkout.
*   **`CheckoutForm`**: Gathers customer details (shipping address, contact info) and confirms the order.
*   **`OrderConfirmation`**: Displays a summary of the placed order.

**6. User Profile & General Components**
*   **`UserProfile`**: Displays customer's/seller's profile information and order history.
*   **`MadeToOrderRequestForm`**: A form for customers to submit made-to-order requests when an item is out of stock.
*   **`ReviewForm`**: Allows customers to submit reviews for purchased products.
*   **`PromotionsDisplay`**: Displays active promotions or featured products.

## 4. Basic UI/UX Flow Diagram

```mermaid
graph TD 
    A[Start] --> B{Landing Page / Home}  
    B --> C{View Products / Categories} 
    C --> D{Product Detail Page}  
    D --> E{Add to Cart} 
    E --> F{Shopping Cart} 
    F --> G{Checkout} 
    G --> H[Order Confirmation]  
    B --> I{Login / Signup} 
    I --> J{User Dashboard}  
    J -- Customer --> K{View Order History} 
    J -- Seller --> L{Seller Dashboard}  
    L --> M{Manage Products} 
    M --> N{Add/Edit Product} 
    L --> O{View Orders Seller}  
    D --> P{Made-to-Order Request} 
    P --> Q{Request Confirmation}  
    H --> R[End] 
    Q --> R 
    K --> R 
    N --> L 
    O --> L  

    subgraph Customer Flow 
        C; D; E; F; G; H; K; P; Q 
    end  

    subgraph Seller Flow 
        L; M; N; O 
    end  

    subgraph Core User Actions 
        I; J 
    end