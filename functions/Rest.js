const products = [
    "Laptop",
    "Mobile",
    "Keyboard",
    "Mouse",
    "Monitor"
];

const [firstProduct, ...remainingProducts] = products;

console.log(firstProduct);
console.log(remainingProducts);