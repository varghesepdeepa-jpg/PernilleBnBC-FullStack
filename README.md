# 🏨 Pernille's Bed & Breakfast - Admin Dashboard

A full-stack web application built using a decoupled Three-Tier Architecture to manage guest reservations and front-desk booking operations.

## 🛠️ Project Architecture & Tech Stack
* **Frontend Layer (`PernilleBnBReact`):** React (Vite), Axios for API requests, JavaScript, CSS.
* **Backend Layer (`PernilleBnBApiDB`):** C# .NET Core WebAPI, Entity Framework Core (EF Core), Swagger OpenAPI.
* **Database Layer:** PostgreSQL (relational storage).

---

## 💾 Database Schema (Models)
The system operates on two connected core tables managed via EF Core migrations:
* **`Room`:** `Id` (PK), `RoomNumber`, `Type` (Single/Double/Suite), `PricePerNight`, `IsAvailable`.
* **`Booking`:** `Id` (PK), `GuestName`, `RoomId` (FK), `CheckInDate`, `CheckOutDate`, `TotalPrice`, `Status`.

---

## 🔌 API Endpoints Map
The C# backend exposes the following RESTful routing endpoints:

### 🛏️ Rooms Controller (`/api/rooms`)
* `GET /api/rooms` - Fetches all available rooms for selection mapping.
* `POST /api/rooms` - Adds a new room tier to the inventory dashboard.

### 📅 Bookings Controller (`/api/bookings`)
* `GET /api/bookings` - Retrieves the live master schedule overview.
* `POST /api/bookings` - Creates a new reservation entry (utilizes `CreateBookingsDto`).
* `PUT /api/bookings/{id}` - Updates guest information or stay dates.
* `DELETE /api/bookings/{id}` - Cancels and clears a booking row from the database.

---

## 🚀 Key Functional Features
* **Full CRUD Management:** Complete client-to-server lifecycle for handling reservations.
* **Dynamic Form Mapping:** Frontend drop-downs load active room options straight from live database queries.
* **Conditional UI Styling:** Uses color-coded badges to instantly track active, pending, or canceled stays.
