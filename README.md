# restaurant-backend

A Node.js + Express backend for a **multi-tenant restaurant SaaS** application. It provides user authentication, restaurant management, and menu APIs — all connected to a MongoDB database.

---

## Tech Stack

- **Node.js** — JavaScript runtime
- - **Express.js** — Web framework for building APIs
  - - **MongoDB + Mongoose** — Database and data modeling
    - - **JWT (JSON Web Token)** — Secure user authentication
      - - **bcrypt.js** — Password hashing
        - - **CORS** — Allows frontend to communicate with this backend
         
          - ---

          ## Features

          - User registration and login with hashed passwords
          - - JWT-based authentication for secure access
            - - Restaurant creation linked to each user
              - - Menu management (add items with name and price)
                - - Public endpoints for dynamic restaurant websites
                 
                  - ---

                  ## Getting Started

                  ### 1. Clone the repository

                  ```
                  git clone https://github.com/digiinnovators2025-cloud/restaurant-backend.git
                  cd restaurant-backend
                  ```

                  ### 2. Install dependencies

                  ```
                  npm install
                  ```

                  ### 3. Set up environment variables

                  Create a `.env` file in the root folder and add:

                  ```
                  MONGO_URI=your_mongodb_connection_string
                  JWT_SECRET=your_secret_key
                  PORT=5000
                  ```

                  ### 4. Run the server

                  ```
                  node index.js
                  ```

                  The server will start on `http://localhost:5000`

                  ---

                  ## API Endpoints

                  | Method | Endpoint | Description |
                  |--------|----------|-------------|
                  | POST | /register | Register a new user + create restaurant |
                  | POST | /login | Login and receive JWT token |
                  | GET | /menu/:restaurantId | Get menu items for a restaurant |
                  | POST | /menu | Add a new menu item |

                  ---

                  ## Database Models

                  **User** — email, password, restaurantId

                  **Restaurant** — name, slug

                  **Menu** — restaurantId, name, price

                  ---

                  ## Deployment

                  This backend is designed to be deployed on **Render**.

                  1. Push this repo to GitHub
                  2. 2. Create a new Web Service on [Render](https://render.com)
                     3. 3. Connect this repository
                        4. 4. Set environment variables (MONGO_URI, JWT_SECRET)
                           5. 5. Deploy!
                              6. 
                              ---

                              ## License

                              MIT
