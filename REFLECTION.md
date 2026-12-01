# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

Building UI imperatively means we tell the browser what to do step by step .Declaratively means we tell React how we want the UI to look like,and React handles the steps.

2. Why must a component name start with a capital letter?

To tell React it is a component, not a normal HTML element.

3. What does a fragment <>...</> do, and why not just use a <div>?

fragment <>...</> group elements together without adding extra element to the HTML structure, like <div> does.

4. Name one benefit of splitting the UI into small components.

Code is easier to be understand and to be reuse.

# Week 6 Reflection

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.

   When I click Place Order, CheckoutForm calls onPlaceOrder(values). This runs handlePlaceOrder(details) in CartPage.jsx. It then calls placeOrders(user, cart, details) to save the order in Firestore. The placeOrders() function uses writeBatch() to create the order document, and batch.commit() saves it.

   After saving, clearCart() empties my cart and navigate("/orders") opens the Orders page. The OrdersPage uses useMyOrders() and subscribeToMyOrders() to listen for my orders using onSnapshot().

   I do not use setOrders because Firestore automatically sends updated order data, so the page updates by itself.

2. Why is orders a top-level collection, and why does each order copy vendorName and each item’s name and price instead of storing only IDs?

   orders uses top-level collection because it makes it easier to find all orders belonging to a student using studentUid. An order can also contain items from different vendors. vendorName, item names and prices are saved in the order so this helps to display the original details without looking them up again. This also ensure the order shows what customer originally purchased even if changes are made to the vendor's menu later.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

   Personal Feature: Sort Menu Items by Price or Popularity

   Firestore path: vendors/{vendorId}/menu/{itemId}
   Fields used:
   - price: sorts menu items by price
   - popularity: sorts menu items by popularity

   Code that reads the data: (src/services/vendors.js)
   if (sortBy === "price-asc") {
   menuQuery = query(menuRef, orderBy("price", "asc"));
   } else if (sortBy === "price-desc") {
   menuQuery = query(menuRef, orderBy("price", "desc"));
   } else if (sortBy === "popularity") {
   menuQuery = query(menuRef, orderBy("popularity", "desc"));
   }
