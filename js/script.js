document.addEventListener('DOMContentLoaded', function() {
    const products = [
        {
            id: 1,
            name: "iPhone 15 Pro",
            price: 999,
            category: "Smartphones",
            rating: 4.8,
            description: "Latest iPhone with advanced camera and A17 Pro chip",
            inStock: true
        }
        // Add more products as needed
    ];

    let cart = [];

    // Function to add product to cart
    function addToCart(productId) {
        console.log("Attempting to add product with ID: " + productId);
        const product = products.find(p => p.id === productId);
        if (product) {
            cart.push(product);
            console.log("Product added to cart: " + JSON.stringify(product));
            localStorage.setItem('cart', JSON.stringify(cart));
            console.log("Cart updated: " + JSON.stringify(cart));
        } else {
            console.error("Product with ID: " + productId + " not found.");
        }
    }

    // Event listener for "Add to Cart" button
    document.querySelector('button.add-to-cart').addEventListener('click', function() {
        addToCart(1); // Assuming product ID 1 for testing
        console.log('Add to Cart button clicked');
    });
});
