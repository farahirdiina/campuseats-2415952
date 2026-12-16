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

# Week 7 Reflection

1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed, and which condition stops everyone else.

   order rule:

   match /menu/{itemId} {
   allow read: if true;
   allow write: if isAdmin()
   || (signedIn()
   && vendorOwner(vendorId) == request.auth.uid);
   }

   The match /menu/{itemId} identifies the menu items under each vendor. The allow read: if true means anyone can view the menu. For writing, isAdmin() allows admin to make changes. Otherwise, the user must be signed in and their UID must match the vendor's ownerUid. This means only admin and the shop owner can add, edit or delete menu items. Students and other users cannot modify the menu.

2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules

   Users: Users can read and update their own documents, but cannot change their role. They can create their own accounts with the student role. Administrators can read, update and delete all user documents.

   Vendors: Everyone can read approved vendors. Administrators can manage all vendor documents, while vendor owners can create and update their own vendor information.

   Menu: Everyone can view menu items, but only administrators and the respective vendor owners can create, update or delete menu items.

   Orders: Students can read their own orders and create new orders. They can update their pickup time or delete their own orders while the status is Received. Vendor owners can read orders from their shops and update their statuses. Administrators can read and delete all orders.

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

   Hiding buttons only controls what users see on the website. Students can still try to change data directly through Firestore. Firestore Security Rules provide the actual protection by checking user permissions before allowing changes. This prevents students from changing menu prices.

# Week 8 Reflection

1. List your tests (at least 3). For each: what it checks, and what bug it would catch.

   a. Checkout validation: Checks invalid names, missing fields and incorrect pickup times. Catches form validation errors.

   b. MenuItemCard: Checks whether menu item information displays correctly. Catches display problems.

   c. ProtectedRoute: Checks whether users can access pages according to their permissions. Catches unauthorised access.

   d. Sorting feature: Checks sorting by price and popularity, including empty lists and whether the original array remains unchanged. Catches sorting errors.

2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.

   Deployment steps:
   - Ran npm run build to compile the React application and generate the production files in the dist folder.
   - Opened firebase.json and configured Firebase Hosting to use dist as the public folder. I also added a rewrite rule to redirect website routes to index.html so that pages could be accessed directly.
   - Added the path to my existing firestore.rules file into firebase.json under the Firestore configuration.
   - Ran npm run deploy, which built the project and deployed both the Firestore rules and website to Firebase Hosting.

   Live URL: https://campuseats-2415952.web.app

   I encountered an issue when deploying my project because Firebase could not find my local Firestore rules file. I solved this by creating the missing firestore.rules file, copying my rules from the Firebase Console and checking the configuration in firebase.json.

3. One decision from Weeks 5–8 you would make differently now, and why.

   I would explore and understand the tools used in the lab before starting the implementation. This would help me understand why certain configurations and functions are needed instead of simply following the instructions. It would also make me more confident when working on similar tasks independently.
