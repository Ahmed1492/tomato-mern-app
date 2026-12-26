# Food Flow

A full-stack food ordering app built with the MERN stack. Customers browse the menu, fill a basket, pay by cash or card, and follow their orders. The restaurant runs its menu and orders from a separate admin panel.

| Folder | What it is |
| --- | --- |
| [`frontend`](frontend) | The customer website |
| [`admin`](admin) | The restaurant's admin panel |
| [`backend`](backend) | The API, database models and payments |

## Demo

[![Live Demo](https://img.shields.io/badge/View%20Live-Vercel-blue?style=for-the-badge&logo=vercel)](https://food-flow-livid.vercel.app/)

[![Recorded Demo](https://img.shields.io/badge/Watch%20Demo-LinkedIn-green?style=for-the-badge&logo=linkedin)](https://www.linkedin.com/posts/activity-7386867957064155136-ktGH?utm_source=share&utm_medium=member_android&rcm=ACoAAD-hKsAB1QXZ1eSyBx8nGWP48RuYiBX5Bdg)

## Customer website

**Browse and search**
- Home page with dish categories, a paged menu, reviews and an app section
- Quick search with suggestions and your recent searches
- Search page with category filter, price limit and sorting by name or price
- Dish popup with photo, description, price and quantity

**Account**
- Sign up and sign in, with clear messages when a field is wrong
- Account menu with links to the profile, orders, saved dishes and basket
- Profile page with order history and saved dishes
- Add, change or remove a profile photo
- Save favorite dishes

**Basket and checkout**
- Add and remove dishes, with the total updated as you go
- Signed-in customers keep their basket when they come back
- Promo codes: `SAVE10` takes 10% off, `FREE5` takes $5 off
- Cash on delivery, or card payment with Stripe
- Flat $2 delivery fee

**Orders**
- Order list with status filters: Food Processing, Out for Delivery, Delivered, Cancelled
- Progress bar, dishes, price details and address for each order
- "Order again" puts the dishes of an old order back in the basket

**Everywhere**
- Works on phones, tablets and computers
- About and Contact pages, with common questions and answers
- A custom "page not found" page
- Respects the "reduce motion" setting of the device

## Admin panel

**Home**
- Orders waiting for the kitchen and orders on the road
- Sales chart for today or the last 7 days, with order count and average order value
- Best-selling dish and the latest orders

**Orders**
- All orders in one list, with search by order number or customer name
- Filter by status, and change the status of an order
- Cash orders are marked as paid when they are delivered

**Menu**
- List of all dishes, with search by name or category, and the average price
- Add a dish with photo, description, category and price
- Delete a dish, with a confirmation step

## Backend

- REST API with Express and MongoDB
- Admin routes need a secret key that only the admin panel sends
- Passwords are hashed with bcrypt, and customer routes need a JWT
- Order totals are worked out on the server from the prices in the database, never from the browser
- Card orders are marked as paid only after Stripe confirms the payment
- Dish and profile photos are stored on Cloudinary

### API routes

"Yes" means the request needs the customer's `token` header. "Admin key" means it needs the `admin-key` header.

| Method | Route | What it does | Sign-in |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | Create an account | |
| POST | `/api/auth/login` | Sign in | |
| GET | `/api/auth/user-data` | Get the signed-in customer | Yes |
| POST | `/api/auth/add-image` | Add or change the profile photo | Yes |
| DELETE | `/api/auth/remove-image` | Remove the profile photo | Yes |
| GET | `/api/food/get` | List all dishes | |
| POST | `/api/food/add` | Add a dish | Admin key |
| DELETE | `/api/food/remove` | Delete a dish | Admin key |
| GET | `/api/cart/get` | Get the basket | Yes |
| POST | `/api/cart/add` | Add one of a dish | Yes |
| PUT | `/api/cart/remove` | Remove one of a dish | Yes |
| GET | `/api/favorites/get` | List favorite dishes | Yes |
| POST | `/api/favorites/add` | Save a favorite | Yes |
| DELETE | `/api/favorites/remove` | Remove a favorite | Yes |
| POST | `/api/order/place` | Place an order | Yes |
| POST | `/api/order/verify` | Check the payment of an order | Yes |
| GET | `/api/order/user-orders` | List the customer's orders | Yes |
| GET | `/api/order/history` | Order history with totals | Yes |
| GET | `/api/order/orders` | List all orders | Admin key |
| PUT | `/api/order/update-status` | Change an order's status | Admin key |

## Technologies

- **Website and admin:** React 19, Vite 7, Tailwind CSS 4, React Router 7, Axios
- **Backend:** Node.js, Express 5, Mongoose 8
- **Database:** MongoDB
- **Services:** Stripe (payments), Cloudinary (photos)

## Run it on your computer

You need Node.js 20.19 or newer, a MongoDB database, and Cloudinary and Stripe accounts.

1. Get the code:

   ```bash
   git clone https://github.com/Ahmed1492/tomato-mern-app.git
   cd tomato-mern-app
   ```

2. Create `backend/.env`:

   ```env
   PORT=4000
   MONGODB_URL=your_mongodb_address
   JWT_SECRET_KEY=a_long_random_text
   BYCRIP_SALT_ROUNDS=10
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   STRIPE_SECRET_KEY=your_stripe_test_key
   FRONTEND_URL=http://localhost:5173
   ADMIN_KEY=another_long_random_text
   ```

   Leave the database name out of `MONGODB_URL`. The app adds `/food-flow` to the end.

3. Create `admin/.env` with the same key:

   ```env
   VITE_ADMIN_KEY=another_long_random_text
   ```

4. Install the packages. Run `npm install` once inside each of the three folders.

5. Start each part in its own terminal:

   | Part | Folder | Command | Address |
   | --- | --- | --- | --- |
   | Backend | `backend` | `npm run server` | http://localhost:4000 |
   | Website | `frontend` | `npm run dev` | http://localhost:5173 |
   | Admin | `admin` | `npm run dev` | http://localhost:3000 |

On your computer, the website and admin call the backend at `http://localhost:4000`. The live website uses the address in `frontend/.env.production`. To change the local one, set `VITE_BACKEND_URL` in `frontend/.env` for the website, or edit `admin/src/App.jsx` for the admin.

To try card payment, use a Stripe test key and the card `4242 4242 4242 4242` with any future date and any CVC.

## Not finished yet

- The admin panel has no sign-in and its build contains the admin key, so run it on your own computer only and never put it online
- The Contact form does not send messages yet
- Name changes on the Profile page are not saved yet
- Express delivery is shown at checkout but cannot be chosen yet

## Contributing

Contributions, issues and feature requests are welcome.

1. Fork the repository
2. Create a branch: `git checkout -b feature/my-feature`
3. Commit your changes: `git commit -m "Add my feature"`
4. Push the branch: `git push origin feature/my-feature`
5. Open a pull request

## Author

**Ahmed Mohamed**

- GitHub: [@AhmedMohamed](https://github.com/ahmed1492)
- LinkedIn: [Ahmed Mohamed](https://www.linkedin.com/in/ahmed-mohamed-8a8619259/)
- Portfolio: [ahmed-mohamed.dev](https://ahmed-mohamed.dev)

## License

This project is licensed under the MIT License.
