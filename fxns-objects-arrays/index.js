// Define a menu with some sample dishes (Object with Arrays)
const menu = [
    { id: 1, name: "Spaghetti Carbonara", price: 12.99 },
    { id: 2, name: "Cheeseburger", price: 8.99 },
    { id: 3, name: "Lasagna", price: 14.99 },
    { id: 4, name: "Sushi Rolls", price: 18.99 },
    { id: 5, name: "Chocolate Cake", price: 6.99 }
];


// Order object to hold customer's order details
const order = {
    dishes: [],
    totalPrice: 0
};


// Function to display the menu
function displayMenu() {
    console.log("Menu:");
    menu.forEach(dish => {
        console.log(`${dish.id}. ${dish.name} - $${dish.price}`);
    });
}


// Function to order a dish by id
function orderDish(dishId) {
    const dish = menu.find(d => d.id === dishId);
    if (dish) {
        order.dishes.push(dish);
        order.totalPrice += dish.price;
        console.log(`${dish.name} added to your order.`);
    } else {
        console.log("Dish not found!");
    }
}


// Function to view the order
function viewOrder() {
    if (order.dishes.length === 0) {
        console.log("You have not ordered anything yet.");
        return;
    }


    console.log("\nYour Order:");
    order.dishes.forEach(dish => {
        console.log(`- ${dish.name} - $${dish.price}`);
    });
    console.log(`Total: $${order.totalPrice.toFixed(2)}`);
}


// Function to clear the order
function clearOrder() {
    order.dishes = [];
    order.totalPrice = 0;
    console.log("Your order has been cleared.");
}


// Example usage
displayMenu();
orderDish(1);  // Order Spaghetti Carbonara
orderDish(3);  // Order Lasagna
orderDish(2);  // Order Cheeseburger
viewOrder();  // View the current order
clearOrder();  // Clear the order
viewOrder();  // Try to view the order after clearing it