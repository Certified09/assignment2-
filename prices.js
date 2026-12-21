
const products = [
    { id: 1, name: "Laptop", price: 850000, quantity: 5, category: "Electronics" },
    { id: 2, name: "Phone", price: 250000, quantity: 10, category: "Electronics" },
    { id: 3, name: "Shoes", price: 75000, quantity: 20, category: "Fashion" },
    { id: 4, name: "Watch", price: 50000, quantity: 15, category: "Accessories" },
    { id: 5, name: "Bag", price: 40000, quantity: 8, category: "Fashion" }
];

// Format prices in Naira
const formatNaira = (amount) => {
    return "₦" + amount.toLocaleString("en-NG");
};


// 1. Use forEach() to display all product names and prices

console.log("1. PRODUCT NAMES AND PRICES");

products.forEach((product) => {
    console.log(`${product.name}: ${formatNaira(product.price)}`);
});


// 2. Use map() to create a new array with a 5% discount

console.log("\n2. PRODUCTS AFTER 5% DISCOUNT");

const discountedProducts = products.map((product) => {
    return {
        name: product.name,
        discountedPrice: product.price * 0.95
    };
});

console.log(discountedProducts);


// 3. Use reduce() to calculate the total value of products in stock

console.log("\n3. TOTAL VALUE OF PRODUCTS IN STOCK");

const totalValue = products.reduce((total, product) => {
    return total + (product.price * product.quantity);
}, 0);

console.log("Total stock value:", formatNaira(totalValue));


// 4. Use an object to add a new product to the existing array

console.log("\n4. ADDING A NEW PRODUCT");

const newProduct = {
    id: 6,
    name: "Keyboard",
    price: 120000,
    quantity: 4,
    category: "Electronics"
};

products.push(newProduct);

console.log("New product added:", newProduct);
console.log("Updated products array:", products);


// 5. Use array destructuring to extract the first two products

console.log("\n5. ARRAY DESTRUCTURING");

const [firstProduct, secondProduct] = products;

console.log("First product:", firstProduct);
console.log("Second product:", secondProduct);
