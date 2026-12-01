# Event Hive API Documentation

## Assignment submitables
### ✅ Github Repo

<a href="https://github.com/omaralphadev/event-hive.git" target="_blank">https://github.com/omaralphadev/event-hive.git</a>

### ✅ Live deployed link
<a href="https://eventhive-practiceteam.vercel.app/api/v1" target="_blank">https://eventhive-practiceteam.vercel.app/api/v1</a>

### ✅ Interview video

<a href="https://youtu.be/ZHdmE7Iv6Mk" target="_blank">https://youtu.be/ZHdmE7Iv6Mk</a>

## Overview

**EventHive** is an event management application designed to simplify the process of creating, discovering, and booking events. It provides a platform where organizers can publish and manage events while attendees can explore available events and book tickets according to their preferences.

The application is built with a structured backend architecture that handles user authentication, role-based access control, event management, booking operations, data validation, and database management, ensuring that the core operations of the platform are handled securely and efficiently.

### Core Features

- **User Authentication:** Users can register and log in securely using password hashing and JWT-based authentication.
- **Role-Based Access Control (RBAC):** The platform supports two roles — `organizer` and `attendee` — with permissions based on their roles.
- **Event Management:** Organizers can create, update, and manage their events, including event details, dates, locations, pricing, and seat availability.
- **Event Discovery:** Users can browse available events and search for events using search queries.
- **Event Details:** Users can retrieve detailed information about individual events, including event descriptions, organizers, pricing, and availability.
- **Booking Management:** Attendees can book tickets for events, while the system manages booking information and ticket quantities.
- **Seat Availability Management:** The system tracks available seats and updates availability based on booking operations.
- **Booking Cancellation:** Bookings can be cancelled, with booking statuses and seat availability managed accordingly.

### Technology Stack

| Technology | Purpose |
|---|---|
| TypeScript | Type safety and maintainable application development |
| Node.js | Backend runtime environment |
| Express.js | REST API development and routing |
| PostgreSQL | Relational database management |
| `pg` | PostgreSQL database interaction |
| Zod | Request validation and data integrity |
| JWT | Authentication and token-based authorization |
| bcrypt | Secure password hashing |

### Backend Architecture

EventHive follows a modular backend architecture to keep the application maintainable, scalable, and organized. Its core structure separates responsibilities into distinct layers:

- **Validation Layer:** Validates incoming requests using Zod schemas to ensure data meets the expected requirements.
- **Repository Layer:** Handles database operations and SQL queries, keeping database logic separate from business logic.
- **Service Layer:** Contains business logic, rules, and operations related to users, events, and bookings.
- **Controller Layer:** Handles HTTP requests and responses, connecting incoming requests with the service layer.
- **Route Layer:** Defines API endpoints and connects them with the appropriate controllers and middleware.

The application also uses middleware for authentication, authorization, request validation, and centralized error handling, helping maintain consistent API behavior.

---

## Project Setup Guide


### 1. Clone the Repository

```bash
git clone https://github.com/omaralphadev/event-hive.git
cd event-hive
```


### 2. Install Dependencies

Install the project's dependencies using npm:

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project's root directory.

```env
PORT=8000
JWT_SECRET=your_access_secret
DATABASE_URL=your_database_url

```

#### Environment Variable Descriptions

| Variable | Description |
|---|---|
| `PORT` | Port on which the application server runs. |
| `JWT_SECRET` | Secret used to sign access tokens. |
| `DATABASE_URL` | Link to connect your database |

Make sure PostgreSQL is running and the database configured in the environment variables exists. Use your own database credentials and strong JWT secrets.

### 4. Start the Application

Run the application in development mode:

```bash
npm run dev
```

### 5. Access the API

Once the server is running, access the API at:

```text
http://localhost:8000/api/v1
```

The port base path may differ depending on your project configuration.

### Notes

- Do not commit your `.env` file to version control. Make sure it is included in `.gitignore`.
- Keep your JWT secrets private.
- Ensure the database connection details are correct before starting the application.


---


- **Base URL:** `http://localhost:8000/api/v1` - Port my be different based on you configuration
- **API format:** JSON
- **Authentication:** Bearer JWT for protected endpoints

## API Documentation
## Authentication

### Sign up

Create a new account.

- **Method:** `POST`
- **Endpoint:** `/user/signup`
- **Authentication:** Authentication not required.

#### Request body

| Field | Type | Required in example | Description |
|---|---|---:|---|
| `name` | string | Yes | User's name |
| `email` | string | Yes | User's email address |
| `password` | string | Yes | Account password |
| `role` | string | Yes | Role supplied in the example: `organizer` |

#### Example request

```http
POST /api/v1/user/signup
Content-Type: application/json
```

```json
{
  "name": "Sarah Conor",
  "email": "sarah@eventhive.com",
  "password": "securePassword123",
  "role": "organizer"
}
```


### Log in

Authenticate an existing user.

- **Method:** `POST`
- **Endpoint:** `/user/login`
- **Authentication:** Authentication not required

#### Request body

| Field | Type | Required in example | Description |
|---|---|---:|---|
| `email` | string | Yes | Registered email address |
| `password` | string | Yes | Account password |

#### Example request

```http
POST /api/v1/user/login
Content-Type: application/json
```

```json
{
  "email": "sarah@eventhive.com",
  "password": "securePassword123"
}
```

---


## Events

### Create an event

Create an event. The collection specifies Bearer token authentication.

- **Method:** `POST`
- **Endpoint:** `/events`
- **Authentication:** Bearer token
- **Role:** User's role has to be 'organizer'

#### Request headers

| Header | Value |
|---|---|
| `Authorization` | `Bearer <JWT>` |
| `Content-Type` | `application/json` |

#### Request body

| Field | Type | Example | Description |
|---|---|---|---|
| `title` | string | `Cloud Computing with AWS` | Event title |
| `description` | string | `Explore cloud infrastructure...` | Event description |
| `category` | string | `tech` | Event category |
| `date` | string (date/time) | `2027-01-05T10:00:00.000Z` | Event date and time |
| `location` | string | `Cloud Academy, Dhaka` | Event location |
| `total_seats` | number | `90` | Total seats available for the event |
| `price` | number | `3000.00` | Price supplied in the collection |

#### Example request

```http
POST /api/v1/events
Authorization: Bearer <JWT>
Content-Type: application/json
```

```json
{
  "title": "Cloud Computing with AWS",
  "description": "Explore cloud infrastructure, deployment strategies, serverless architecture, and AWS services.",
  "category": "tech",
  "date": "2027-01-05T10:00:00.000Z",
  "location": "Cloud Academy, Dhaka",
  "total_seats": 90,
  "price": 3000.00
}
```


### Get all events

Retrieve all events. You can optionally search events by title or description using the `search` query parameter.

- **Method:** `GET`
- **Endpoint:** `/events` or `/events?search=<what you want to search>`
- **Authentication:** Authentication not required

#### Query parameters

| Parameter | Type | Required | Description |
|---|---|---|---|
| `search` | string | No | Search events by title or description |

#### Example request (without search)

```http
GET /api/v1/events
Authorization: Bearer <JWT>
```

### Get an event by ID

Retrieve a single event by its ID.

- **Method:** `GET`
- **Endpoint:** `/events/:id`
- **Authentication:** Authentication not required

#### Path parameters

| Parameter | Type | Description |
|---|---|---|
| `id` | number | Event ID |

#### Example request

```http
GET /api/v1/events/11
Authorization: Bearer <JWT>
```

---

### Update an event

Update event fields using a partial request body.

- **Method:** `PATCH`
- **Endpoint:** `/events/:id`
- **Authentication:** Bearer token
- **Role:** Role has to be organizer
- **Condition:** Can only update events which were created by the caller user

#### Path parameters

| Parameter | Type | Description |
|---|---|---|
| `id` | number | Event ID |

#### Request body

These fields has to be send in json format as a request body.

| Field | Type | Example |
|---|---|---|
| `total_seats` | number | `50` |
| `title` | string | `Kichu na` |

#### Example request

```http
PATCH /api/v1/events/11
Authorization: Bearer <JWT>
Content-Type: application/json
```

```json
{
  "total_seats": 50,
  "title": "Kichu na"
}
```


### Delete an event

Delete an event by its ID.

- **Method:** `DELETE`
- **Endpoint:** `/events/:id`
- **Authentication:** Bearer token
- **Role:** Role has to be organizer
- **Condition:** Can only delete events which were created by the caller user

#### Path parameters

| Parameter | Type | Description |
|---|---|---|
| `id` | number | Event ID |

#### Example request

```http
DELETE /api/v1/events/11
Authorization: Bearer <JWT>
```


---

## Bookings

### Book an event

Create a booking for an event.

- **Method:** `POST`
- **Endpoint:** `/bookings`
- **Authentication:** Bearer token
- **Role:** Role has to be 'attendee'

#### Request headers

| Header | Value |
|---|---|
| `Authorization` | `Bearer <JWT>` |
| `Content-Type` | `application/json` |

#### Request body

| Field | Type | Example | Description |
|---|---|---|---|
| `event_id` | number | `13` | ID of the event to book |
| `tickets_booked` | number | `1` | Number of tickets requested |

#### Example request

```http
POST /api/v1/bookings
Authorization: Bearer <JWT>
Content-Type: application/json
```

```json
{
  "event_id": 13,
  "tickets_booked": 1
}
```


---

### Get bookings

Retrieve bookings.

- **Method:** `GET`
- **Endpoint:** `/bookings`
- **Authentication:** Bearer token

#### Example request

```http
GET /api/v1/bookings
Authorization: Bearer <JWT>
```



### Cancel a booking

Cancel a booking using its booking ID.

- **Method:** `PATCH`
- **Endpoint:** `/bookings/:id/cancel`
- **Authentication:** Bearer token
- **Role:** Role has to be attendee
- **Condition:** Can only cancel bookings which were created by the caller user

#### Path parameters

| Parameter | Type | Description |
|---|---|---|
| `id` | number | Booking ID |

#### Example request

```http
PATCH /api/v1/bookings/26/cancel
Authorization: Bearer <JWT>
```

It is not required to send request body for this operation.



## Authentication details

For endpoints where the collection configures Bearer authentication, include the JWT in the `Authorization` header:

```http
Authorization: Bearer <JWT>
```

Replace `<JWT>` with a valid token.




