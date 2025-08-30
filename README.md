# Tech Cart - Electronics E-Commerce Website

A modern, responsive electronics e-commerce website built with HTML, CSS, JavaScript, and Bootstrap.

## Features

### 🛍️ Core E-Commerce Features
- **Product Catalog**: Browse through a variety of electronics products
- **Product Details**: Detailed product pages with specifications
- **Shopping Cart**: Add/remove items, update quantities
- **Search Functionality**: Search products by name, description, or category
- **Responsive Design**: Works on desktop, tablet, and mobile devices

### 🎨 Design Features
- **Modern UI**: Clean, professional design with gradient backgrounds
- **Bootstrap 5**: Responsive grid system and components
- **Font Awesome Icons**: Professional iconography throughout
- **Smooth Animations**: CSS transitions and hover effects
- **Toast Notifications**: User feedback for actions

### 🛒 Shopping Features
- **Add to Cart**: One-click product addition
- **Cart Management**: View, update quantities, remove items
- **Local Storage**: Cart persists between sessions
- **Order Summary**: Calculate subtotal, shipping, tax, and total

### 📱 Pages
1. **Home Page** (`index.html`) - Hero section, categories, featured products
2. **Product Details** (`product-details.html`) - Detailed product information
3. **Shopping Cart** (`cart.html`) - Cart management and checkout
4. **Login/Register** (`login.html`) - User authentication (simulated)

## Technologies Used

- **HTML5**: Semantic markup and structure
- **CSS3**: Custom styles with CSS variables and animations
- **JavaScript**: Dynamic functionality and interactivity
- **Bootstrap 5**: Responsive framework and components
- **Font Awesome**: Icon library
- **Local Storage**: Client-side data persistence

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Local web server (optional, for development)

### Installation
1. Clone or download the project files
2. Open `index.html` in your web browser
3. No build process or dependencies required

### File Structure
```
electronics-ecommerce/
├── index.html          # Home page
├── product-details.html # Product detail page
├── cart.html          # Shopping cart page
├── login.html         # Login/register page
├── css/
│   └── style.css      # Custom styles
├── js/
│   └── script.js      # Main JavaScript functionality
└── README.md          # This file
```

## Usage

### Browsing Products
- Navigate through featured products on the home page
- Use the search bar to find specific products
- Click "View Details" to see product specifications
- Filter products by category (programmatically available)

### Shopping Cart
- Click "Add to Cart" on any product
- View cart by clicking the cart icon in the navigation
- Update quantities or remove items from the cart
- Proceed to checkout (simulated functionality)

### Responsive Design
- The website adapts to different screen sizes
- Mobile-friendly navigation with hamburger menu
- Responsive product grid layout

## Customization

### Adding Products
Edit the `products` array in `js/script.js`:

```javascript
const products = [
    {
        id: 9,
        name: "New Product",
        price: 299,
        category: "Category",
        image: "image-url.jpg",
        rating: 4.5,
        description: "Product description",
        inStock: true
    }
    // Add more products...
];
```

### Styling
Modify `css/style.css` to customize:
- Color scheme (CSS variables in `:root`)
- Typography and spacing
- Component styles
- Animations and transitions

### Features
Extend functionality in `js/script.js`:
- Add user authentication
- Implement payment processing
- Add product filtering and sorting UI
- Integrate with a backend API

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available under the MIT License.

## Contributing

1. Fork the project
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Open a pull request

## Demo

Open `index.html` in your web browser to see the live demo. The website includes sample electronics products with images, prices, and descriptions.

## Future Enhancements

- User authentication and profiles
- Product reviews and ratings
- Wishlist functionality
- Order history
- Payment integration
- Admin dashboard
- Product categories filtering
- Advanced search with filters
- Product comparison
- Newsletter subscription backend
- Social media integration
