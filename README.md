# Natours 🌍

A full-stack tour booking web application built with Node.js, Express, MongoDB, and Pug. Features a REST API alongside server-side rendered views, JWT authentication, role-based access control, image processing, and email notifications.

## Screenshots

> Home page lists all available tours with cover images, ratings, price, duration, and difficulty.
> Each tour has a dedicated detail page with an interactive map, start dates, guides, and user reviews.

## Features

- **Full-stack**: REST API + server-side rendered HTML views with Pug
- **Authentication**: JWT via Authorization header or HTTP-only cookie, with logout support
- **Role-based access**: `user`, `guide`, `lead-guide`, `admin` roles with route-level enforcement
- **Tour management**: CRUD for tours with image upload (cover + gallery), auto-resize with Sharp
- **Review system**: Users can create, update, and delete reviews; admins can moderate
- **User profile**: Photo upload, account settings, soft-delete account
- **Advanced querying**: Filtering, sorting, field selection, and pagination via query strings
- **Aggregation pipelines**: Tour statistics by difficulty, monthly tour plan by year
- **Geospatial data**: Tour start locations and stop coordinates stored as GeoJSON
- **Email**: Password reset and notifications via Nodemailer (Mailtrap-ready)
- **Security**: Helmet CSP, rate limiting (100 req/hr per IP), Mongo sanitization, XSS protection, HTTP parameter pollution prevention
- **Interactive map**: Powered by Neshan Maps Platform

## Tech Stack

| Layer            | Technology                                                         |
| ---------------- | ------------------------------------------------------------------ |
| Runtime          | Node.js                                                            |
| Framework        | Express.js                                                         |
| Database         | MongoDB + Mongoose                                                 |
| Templating       | Pug                                                                |
| Auth             | JSON Web Tokens (jsonwebtoken)                                     |
| Password hashing | bcryptjs                                                           |
| Image processing | Sharp + Multer                                                     |
| Email            | Nodemailer                                                         |
| Maps             | Neshan Maps Platform                                               |
| Security         | Helmet, express-rate-limit, express-mongo-sanitize, xss-clean, hpp |
| Bundler          | Parcel                                                             |
| Linting          | ESLint (Airbnb config)                                             |

## Project Structure

```
natours/
├── app.js                        # Express app, middleware, route mounting
├── server.js                     # DB connection, server start, error handlers
├── config.env                    # Environment variables
├── controllers/
│   ├── authController.js         # signup, login, logout, protect, restrict, password flows
│   ├── tourController.js         # Tour CRUD, image upload/resize, stats, monthly plan
│   ├── userController.js         # User profile, photo upload, admin user management
│   ├── reviewController.js       # Review CRUD
│   ├── viewsController.js        # Pug page rendering
│   ├── handlerFactory.js         # Generic factory handlers (getOne, getAll, createOne...)
│   └── errorController.js        # Global error handler
├── models/
│   ├── tourModel.js              # Tour schema, virtuals, indexes, middleware
│   ├── userModel.js              # User schema, bcrypt hooks, password methods
│   └── reviewModel.js            # Review schema, auto-calc ratings average
├── routes/
│   ├── tourRoutes.js             # Tour routes + nested reviews
│   ├── userRoutes.js             # Auth + user management routes
│   ├── reviewRoutes.js           # Review routes (standalone + nested)
│   └── viewRoutes.js             # HTML page routes
├── views/                        # Pug templates
│   ├── base.pug
│   ├── overview.pug
│   ├── tour.pug
│   ├── login.pug
│   ├── account.pug
│   ├── _header.pug
│   ├── _footer.pug
│   └── _reviewCard.pug
├── public/                       # Static assets (CSS, JS, images)
│   ├── css/style.css
│   └── js/
│       ├── index.js              # Client-side entry point
│       ├── login.js
│       ├── mapbox.js
│       ├── updateSettings.js
│       └── bundle.js             # Parcel build output
├── utils/
│   ├── appError.js               # Custom error class
│   ├── catchAsync.js             # Async error wrapper
│   ├── apiFeatures.js            # Filter/sort/paginate query builder
│   └── email.js                  # Nodemailer email helper
├── dev-data/
│   └── data/
│       ├── import-dev-data.js    # Seed/delete script for DB
│       ├── tours.json
│       ├── users.json
│       └── reviews.json
└── Bruno_api/                    # Bruno API testing collection
```

## Getting Started

### Prerequisites

- Node.js v10+
- MongoDB (local or Atlas)
- Mailtrap account (for email testing)
- Neshan Maps API key (for the tour map)

### Installation

```bash
git clone https://github.com/mohammadh-ghasemi/natours.git
cd natours
npm install
```

### Environment Setup

Create a `config.env` file in the project root:

```env
NODE_ENV=development
PORT=3000

DATABASE_LOCAL=mongodb://localhost:27017/natours

JWT_SECRET=your-strong-secret-key-here
JWT_EXPIRES_IN=30d
JWT_COOKIE_EXPIRES_IN=30

EMAIL_USERNAME=your_mailtrap_username
EMAIL_PASSWORD=your_mailtrap_password
EMAIL_HOST=sandbox.smtp.mailtrap.io

VITE_NESHANMAP_API_KEY=your_neshan_api_key
```

### Seed the Database

```bash
# Import sample data
node dev-data/data/import-dev-data.js --import

# Delete all data
node dev-data/data/import-dev-data.js --delete
```

### Run

```bash
# Development
npm start

# Production
npm run start:prod
```

The app will be available at `http://127.0.0.1:3000`

## API Reference

All API routes are prefixed with `/api/v1`.

### Authentication

| Method | Endpoint                      | Auth | Description                     |
| ------ | ----------------------------- | ---- | ------------------------------- |
| POST   | `/users/signup`               | ❌   | Register a new user             |
| POST   | `/users/login`                | ❌   | Login and receive JWT           |
| GET    | `/users/logout`               | ❌   | Clear auth cookie               |
| POST   | `/users/forgotPassword`       | ❌   | Request password reset email    |
| PATCH  | `/users/resetPassword/:token` | ❌   | Reset password with token       |
| PATCH  | `/users/updateMyPassword`     | ✅   | Update password while logged in |

### Users

| Method | Endpoint          | Auth | Role  | Description                       |
| ------ | ----------------- | ---- | ----- | --------------------------------- |
| GET    | `/users/me`       | ✅   | any   | Get current user's profile        |
| PATCH  | `/users/updateMe` | ✅   | any   | Update name, email, profile photo |
| DELETE | `/users/deleteMe` | ✅   | any   | Soft-delete current account       |
| GET    | `/users`          | ✅   | admin | Get all users                     |
| GET    | `/users/:id`      | ✅   | admin | Get a user                        |
| PATCH  | `/users/:id`      | ✅   | admin | Update a user                     |
| DELETE | `/users/:id`      | ✅   | admin | Delete a user                     |

### Tours

| Method | Endpoint                    | Auth | Role                     | Description                         |
| ------ | --------------------------- | ---- | ------------------------ | ----------------------------------- |
| GET    | `/tours`                    | ❌   | —                        | Get all tours                       |
| GET    | `/tours/:id`                | ❌   | —                        | Get a single tour                   |
| GET    | `/tours/top-5-cheap`        | ❌   | —                        | Alias: top 5 cheap tours            |
| GET    | `/tours/tour-stats`         | ❌   | —                        | Aggregated stats by difficulty      |
| GET    | `/tours/monthly-plan/:year` | ✅   | admin, lead-guide, guide | Tours per month for a given year    |
| POST   | `/tours`                    | ✅   | admin, lead-guide        | Create a new tour                   |
| PATCH  | `/tours/:id`                | ✅   | admin, lead-guide        | Update tour (supports image upload) |
| DELETE | `/tours/:id`                | ✅   | admin, lead-guide        | Delete a tour                       |

### Reviews

| Method | Endpoint       | Auth | Role        | Description         |
| ------ | -------------- | ---- | ----------- | ------------------- |
| GET    | `/reviews`     | ✅   | any         | Get all reviews     |
| GET    | `/reviews/:id` | ✅   | any         | Get a single review |
| POST   | `/reviews`     | ✅   | user        | Create a review     |
| PATCH  | `/reviews/:id` | ✅   | user, admin | Update a review     |
| DELETE | `/reviews/:id` | ✅   | user, admin | Delete a review     |

Reviews are also accessible as a nested route under tours:

```
GET  /api/v1/tours/:tourId/reviews
POST /api/v1/tours/:tourId/reviews
```

### Query String Options (for list endpoints)

```
# Filtering
GET /api/v1/tours?difficulty=easy&price[lte]=1500

# Sorting
GET /api/v1/tours?sort=-ratingsAverage,price

# Field selection
GET /api/v1/tours?fields=name,price,duration

# Pagination
GET /api/v1/tours?page=2&limit=10
```

## Data Models

### Tour

| Field             | Type            | Notes                          |
| ----------------- | --------------- | ------------------------------ |
| `name`            | String          | 10–40 characters, unique       |
| `slug`            | String          | Auto-generated from name       |
| `duration`        | Number          | In days                        |
| `maxGroupSize`    | Number          |                                |
| `difficulty`      | String          | `easy`, `medium`, `difficult`  |
| `ratingsAverage`  | Number          | 1–5, auto-updated from reviews |
| `ratingsQuantity` | Number          | Auto-updated from reviews      |
| `price`           | Number          |                                |
| `priceDiscount`   | Number          | Must be less than price        |
| `summary`         | String          |                                |
| `description`     | String          |                                |
| `imageCover`      | String          | Filename                       |
| `images`          | [String]        | Array of filenames             |
| `startDates`      | [Date]          | Available start dates          |
| `startLocation`   | GeoJSON Point   | Tour origin                    |
| `locations`       | [GeoJSON Point] | Stops with day number          |
| `guides`          | [ObjectId]      | References User                |
| `secretTour`      | Boolean         | Hidden from public queries     |

### Review

| Field    | Type     | Notes           |
| -------- | -------- | --------------- |
| `review` | String   | Review text     |
| `rating` | Number   | 1–5             |
| `tour`   | ObjectId | References Tour |
| `user`   | ObjectId | References User |

## Security

- **Helmet** — sets secure HTTP headers with a custom CSP for Neshan Maps
- **Rate limiting** — 100 requests per hour per IP on all `/api` routes
- **Mongo sanitize** — prevents NoSQL query injection
- **XSS clean** — sanitizes user input against HTML/JS injection
- **HPP** — prevents HTTP parameter pollution (whitelisted fields: `duration`, `price`, `ratingsAverage`, etc.)
- **bcryptjs** — passwords hashed before storage, never returned in responses
- **JWT** — tokens signed with a secret, verified on every protected request; invalidated on password change

## API Testing

A [Bruno](https://www.usebruno.com/) collection is included under `Bruno_api/`. Import it into Bruno to get pre-configured requests for all authentication, tour, user, and review endpoints.

## License

ISC
