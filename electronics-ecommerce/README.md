# Tech Cart - Electronics E-Commerce Website

A modern, responsive e-commerce website for electronics and gadgets built with HTML, CSS, JavaScript, and Bootstrap.

## Features

### 🛍️ Core Functionality
- **Product Catalog**: Display of electronics products with images, prices, and ratings
- **Shopping Cart**: Add/remove items, quantity management, and persistent storage
- **Product Details**: Detailed product pages with specifications and gallery
- **User Authentication**: Login and registration pages
- **Search Functionality**: Real-time product search
- **Responsive Design**: Mobile-first design that works on all devices

### 📱 Pages
1. **Homepage** (`index.html`) - Hero section, categories, and featured products
2. **Product Details** (`product-details.html`) - Detailed product information
3. **Shopping Cart** (`cart.html`) - Cart management and checkout
4. **Login/Register** (`login.html`) - User authentication

### 🎨 Design Features
- Modern gradient design with smooth animations
- Bootstrap 5 for responsive layout
- Font Awesome icons
- Custom CSS with hover effects and transitions
- Toast notifications for user feedback

## Technologies Used

### Frontend
- **HTML5** - Structure and semantics
- **CSS3** - Styling and animations
- **JavaScript** - Interactivity and functionality
- **Bootstrap 5** - Responsive framework
- **Font Awesome** - Icons

### Storage
- **Local Storage** - Cart persistence between sessions

## Installation & Setup

1. **Clone or Download** the project files
2. **Open** `index.html` in a web browser
3. **No server required** - works as a static website

## File Structure

```
electronics-ecommerce/
├── index.html          # Main homepage
├── product-details.html # Product detail pages
├── cart.html          # Shopping cart
├── login.html         # Login/registration
├── css/
│   └── style.css      # Custom styles
├── js/
│   └── script.js      # Main JavaScript functionality
└── README.md          # This file
```

## Usage

### Browsing Products
- Navigate through categories on the homepage
- Use the search bar to find specific products
- Click "View Details" to see product specifications

### Shopping Cart
- Add products to cart from product cards or detail pages
- Manage quantities in the cart page
- Cart persists between browser sessions

### User Authentication
- Click "Login" to access authentication forms
- Switch between login and registration tabs
- Social login options available (Google, Facebook)

## Customization

### Adding Products
Edit the `products` array in `js/script.js`:

```javascript
const products = [
    {
        id: 1,
        name: "Product Name",
        price: 999,
        category: "Category",
        image: "image-url.jpg",
        rating: 4.5,
        description: "Product description",
        inStock: true
    },
    // Add more products...
];
```

### Styling
Modify `css/style.css` to customize:
- Color scheme (CSS variables in `:root`)
- Animations and transitions
- Layout and spacing

### Features
Extend functionality in `js/script.js`:
- Add new product filters
- Implement payment integration
- Add user profiles
- Include wishlist functionality

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers (iOS Safari, Chrome Mobile)

## Future Enhancements

- Backend integration with Java Servlets/JSP
- Database connectivity (MySQL)
- User account management
- Order history
- Payment processing
- Email notifications
- Admin dashboard
- Product reviews and ratings

## License

This project is open source and available under the MIT License.

## Contact

For questions or support, please contact:
- Email: info@Tech Cart.com
- Phone: +1 (555) 123-4567

---

**Note**: This is a frontend demonstration. Backend integration would be required for full e-commerce functionality including user authentication, order processing, and database operations.
