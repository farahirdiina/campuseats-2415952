# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1

- Tool(s): ChatGPT
- What I asked for: I asked why my page was blank on the local host page.
- What I kept, changed or rejected, and why: ChatGPT asked me to checked the console in Chrome. I recognize the error and fixed it.
- One thing the AI got wrong and how I fixed it:I forgot to add export on Header and Footer jsx file so I fixed it.

## Week 2

- Tool(s):chatGPT
- What I asked for: I asked where I should put the in the JSX part of the code for Part C3(4.App).
- What I kept, changed or rejected, and why: I typed it outside the function initially, then chatGPT told me it needs to be inside the function.
- One thing the AI got wrong and how I fixed it: ChatGPT writes a new code to copy, I only see where I should add the new codes to my existing ones.

- Tool(s):chatGPT
- What I asked for: I for help troubleshooting for part C2 because my vendor stayed as Mahallah Ali instead of the ones I updated.
- What I kept, changed or rejected, and why: I rejected the step AI provided because it was different from my current code.
- One thing the AI got wrong and how I fixed it: AI provided a long step to fix which is different so I just double checked my code and noticed a line I forgot to add in VendorCard.jsx.

## Week 3

- What I asked for:
  I pasted my CheckoutForm and asked help to complete the TODOs: of limit pickup time to 07:00–22:00 and call onPlaceOrder only when there are no errors.
- What I kept, changed or rejected, and why:
  I added the missing error messages in the JSX and the key values check before onPlaceOrder(values).

- What I asked for: I asked Claude to check my pickup time validation and submit logic.
- What I kept, changed or rejected, and why:
  Changed "7:00" to "07:00", because type="time" returns HH:MM and string comparison would wrongly reject "07:30". Fixed Object, keys to Object.keys and renamed PlaceOrder to `onPlaceOrder.
- One thing the AI got wrong and how I fixed it:

- What I asked for:
  I asked Claude how to derive the cart total with cart.reduce instead of storing it in state.
- What I kept, changed or rejected, and why:
  Kept the total as a derived value and fixed my comma typo so it reads sum + line.item.price \* line.qty.
- One thing the AI got wrong and how I fixed it:
  Claude first used line.price, assuming the price sat on the cart line. My code uses { item, qty }, so I used line.item.price.

- What I asked for:
  I pasted CartItem and asked Claude to check the three TODOs: the + button, the line total, and the Remove button.
- What I kept, changed or rejected, and why:
  Changed + to onChangeQty(item.id, 1), the total to (item.price \* qty).toFixed(2).
- One thing the AI got wrong and how I fixed it:

## Week 4

Tool(s): Claude

- What I asked for: I asked Claude to write cart-context.js, CartProvider.jsx and useCart.js to manage shared cart and order data using the Context API and allow components to access that data.
- What I kept, changed or rejected, and why: I kept the Context structure, the cart and order functions, and the useCart custom hook. I also used useLocalStorage to save the cart and orders after refreshing the page. The custom hook makes it easier for components to access the shared data without repeating useContext(CartContext).
- One thing the AI got wrong and how I fixed it: I checked the code and its connections between files, then fixed any missing imports or incorrect references that caused errors.

- What I asked for: I asked Claude to write the `Layout` component using Header, `<Outlet />` and Footer.
- What I kept, changed or rejected, and why: I kept this structure because it allows the Header and Footer to appear on every page without repeating the same code.
- One thing the AI got wrong and how I fixed it:

- What I asked for: I asked Claude to update my vendor cards to use `Link` and my header navigation to use `NavLink`.
- What I kept, changed or rejected, and why: I kept these changes because they allow users to navigate between pages.
- One thing the AI got wrong and how I fixed it:

- What I asked for: I moved the existing logic from App.jsx into the new filers and asked Claude to check whether the files and components worked together properly.
- What I kept, changed or rejected, and why: I kept my existing code and followed Claude’s suggestions to add missing imports, exports, functions and logic. These changes helped connect the components and make the application run.
- One thing the AI got wrong and how I fixed it: I checked Claude’s suggestions against my code and tested the application in the browser. I corrected any errors that appeared during testing.

- Tool(s): ChatGPT

- What I asked for: I asked ChatGPT to help fix the error `setSelectedVendorId is not defined` when loading the vendor data.
- What I kept, changed or rejected, and why: I used its explanation to check where the setter was declared and accessed.
- One thing the AI got wrong and how I fixed it: The setter was not available inside `useVendors.js`. I fixed this by accessing `setSelectedVendorId` through `useCart()`.

- What I asked for: I asked ChatGPT why my Vendor page showed an error saying `selectedVendor is not defined`.
- What I kept, changed or rejected, and why: I followed the explanation to check the variable names used in my component.
- One thing the AI got wrong and how I fixed it: I found that my code was using the wrong variable name. I changed `selectedVendor` to the correct `vendor` variable.

- What I asked for: I asked ChatGPT to help troubleshoot errors in `CartProvider.jsx` that prevented my application from running properly.
- What I kept, changed or rejected, and why: I used its explanations to check my imports, state declarations and context values.
- One thing the AI got wrong and how I fixed it: I checked the browser console in Chrome and corrected the errors in my existing code rather than replacing the whole file with a new version.

## Week 5 - AI Usage

- None

## Week 6

- What I asked for:
  I asked for help connecting my CampusEats project to Firebase Firestore, including setting up the database, moving vendor and menu data from the JSON file, using `onSnapshot` for live updates, and creating a function to seed demo data.

- What I kept, changed or rejected, and why:
  Kept `subscribeToVendors`, `subscribeToVendor` and `subscribeToMenu` because they listen for changes in Firestore and update the app automatically. I also kept `seedDemoData` to upload my existing vendor and menu data into the database.

- What I asked for:
  I asked for help creating the `useVendor` hook to retrieve vendor details and menu items, handle loading and errors, and clean up subscriptions when leaving the page.

- What I kept, changed or rejected, and why:
  Kept both Firestore subscriptions to retrieve the selected vendor and its menu. I also kept the cleanup functions to stop listening when the user leaves the page.

- What I asked for:
  I asked for help connecting the ordering system to Firestore, including placing orders, retrieving a student's orders, receiving live updates, changing pickup times and cancelling orders.

- What I kept, changed or rejected, and why:
  Kept `writeBatch` to save orders, `onSnapshot` to display updated orders automatically, `updateDoc` to change pickup times, and `deleteDoc` to cancel orders.

- What I asked for:  
  I asked for help fixing errors when connecting the cart and order pages to Firestore, especially the Add to Cart error and the missing `OrderStatus` component.

- What I kept, changed or rejected, and why:
  Renamed the functions in `CartProvider` to match the names expected by the components, fixing the Add to Cart error. I also added the missing `OrderStatus` import so order statuses could be displayed correctly.

- One thing the AI got wrong and how I fixed it:
  The initial suggestion focused on `MenuList`, but I found the actual problem was the function names in `CartProvider` and corrected them.

- What I asked for:
  I asked for help implementing my sorting feature for menu items by price and popularity, and understanding how it works with menu data stored in Firestore.

- What I kept, changed or rejected, and why:
  Kept the `sortMenu()` function to arrange items by price or rating. The sorting is applied to the menu data received from Firestore before displaying it on the vendor page.

## Week 7

- What I asked for: I asked for help fixing the role-based navigation links in the Header component so that students, vendors and administrators would see the appropriate links.

- What I kept, changed or rejected, and why: I kept the role-based conditions using the user's role from useAuth(). This allows vendors to access the dashboard, administrators to access the admin page, and students to access the Become a Vendor page. I also checked that the links were placed inside the Header component and navigation section.

- What I asked for: I asked for help completing the RoleRoute component to restrict access to pages based on the user's role.

- What I kept, changed or rejected, and why: I completed the condition using roles.includes(role) to check whether the current user's role is allowed to access the page. If the role is not permitted, an access message is displayed. I learned how this component works with React Router to control access to different pages.

- What I asked for: I asked for help completing the vendor order management feature, particularly the logic for moving an order to its next status.

- What I kept, changed or rejected, and why: I used STATUSES.indexOf(order.status) + 1 to identify the next status in the order process. The vendor can then update the order using updateOrderStatus(). I also used a condition to display the update button only when another status is available.

- What I asked for: I asked for help completing the Firestore security rules, especially the rules for creating, updating and deleting orders.

- What I kept, changed or rejected, and why: I used the suggested rules to restrict access based on the user's role and ownership of the order. Students can only manage their own orders, while vendors can access orders associated with their stalls. I also learned that Firestore security rules provide actual database protection, whereas frontend route restrictions mainly control what users can access through the interface.

## Week 8

- What I asked for:
  I followed the lab instructions and asked AI to explain how useCallback, useMemo and React.memo work and how they help reduce unnecessary re-renders.

- What I kept, changed or rejected, and why:
  I applied the concepts to CartProvider.jsx and MenuItemCard.jsx, using them to optimise my cart functions, context value and menu item component.

- What I asked for:
  I asked AI to explain the concept of lazy loading, how React.lazy and Suspense work together, and what are the changes that it makes.

- What I kept, changed or rejected, and why:
  I followed the lab instructions to implement lazy loading for DashboardPage, AdminPage and SeedPage in App.jsx, and added Suspense in Layout.jsx to handle the loading state. I checked the build output to confirm that separate chunks were generated.

- What I asked for:
  I asked AI to help me in writing test cases for my personal sorting feature.

- What I kept, changed or rejected, and why:
  I followed the lab requirements to create tests for checkout validation, MenuItemCard, ProtectedRoute and my sorting feature. I also tested sorting by price and popularity, including different cases to check that it worked correctly.

- What I asked for:
  What I asked for:
  I asked AI to help me understand and fix errors when running npm run test:run, as some test files initially failed.

- What I kept, changed or rejected, and why:
  AI helped me to check whether the setup file existed at the correct path. I discovered that I had misspelled setupTests.js as setup test.js, so I corrected the file name. After that, all 13 tests passed successfully.

- One thing the AI got wrong and how I fixed it:
  The initial suggestions did not immediately identify the filename mistake. AI guided me on what to inspect, and I found and corrected the typo myself.
