import Order from "../models/order.model.js";
import asyncHandler from "../utils/asyncHandler.js"

// direct order Backend algorithm:
// 1. Get product ID and quantity.
// 2. Find product in MongoDB.
// 3. Check product availability.
// 4. Check stock.
// 5. Fetch delivery address.
// 6. Calculate final price.
// 7. Create Order.
// 8. Return order information.


// order cart Backend algorithm:
// 1. Get customer's cart.
// 2. Validate cart items.
// 3. Check product availability and stock.
// 4. Fetch delivery address.
// 5. Calculate total amount.
// 6. Create Order.
// 7. Return order information.