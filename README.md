# Online Registration Portal

This repository contains a simple full-stack application that allows users to register/login, view events, and register for events. An admin interface lets you add events and view all registrations.

## Technologies

- **Frontend:** HTML, CSS, JavaScript (vanilla)
- **Backend:** Node.js, Express, MongoDB, Mongoose, bcryptjs, CORS

## Folder Structure

```
ONLINE-REGISTRATION-PORTAL
│
├── backend
│   ├── models
│   │   ├── User.js
│   │   ├── Event.js
│   │   └── Registration.js
│   │
│   ├── routes
│   │   ├── userRoutes.js
│   │   └── adminRoutes.js
│   │
│   ├── uploads        # (not used in this simple version, can be removed)
│   ├── server.js      # entrypoint for server (moved out of uploads)
│   └── package.json
│
├── frontend
│   ├── index.html
│   ├── register.html
│   ├── login.html
│   ├── events.html
│   ├── event-details.html
│   ├── event-register.html
│   ├── admin-login.html
│   ├── add-event.html
│   ├── view-registrations.html
│   ├── style.css
│   └── script.js
│
└── README.md
```

## Backend Setup

1. Navigate into the backend directory:
   ```sh
   cd backend
   ```
2. Install dependencies:
   ```sh
   npm install
   ```
3. Make sure MongoDB is running locally. The app connects to `mongodb://127.0.0.1:27017/registrationDB`.
4. Start the server:
   ```sh
   # from within the backend directory
   npm start          # uses "node server.js" as defined in package.json
   # or run directly:
   node server.js
   ```
   The API listens on port 5000.

## Frontend Usage

- Open any of the `.html` files in the `frontend/` folder using your browser (e.g. open `frontend/index.html`).
- Use the navigation links or directly open pages as needed.
- The frontend communicates with the backend using `fetch()` calls to `http://localhost:5000/api` endpoints.

## User Features

1. **Register:** `/register.html` collects name/email/password and creates an account.
2. **Login:** `/login.html` authenticates the user and redirects to `/events.html`.
3. **View Events:** `/events.html` shows event list.
4. **Event Details:** `/event-details.html?id=<eventId>` shows full details and registration link.
5. **Event Registration:** `/event-register.html?id=<eventId>` lets a user register for that event.

After successful registration, a confirmation message appears.

## Admin Features

- Admin login page: `/admin-login.html` (use credentials: `admin` / `admin123`).
- After login, you can add new events (`/add-event.html`).
- You can view all registrations at `/view-registrations.html`.

> **Note:** Admin security is simplified; in a real app, you'd use proper authentication.

## Running the Entire Project

1. Start MongoDB (ensure `mongod` is running).
2. Start the backend server as described above.
3. Open `frontend/index.html` in your browser to begin using the application.

## Additional Notes

- Errors are handled via HTTP status codes and error messages returned as JSON.
- Passwords are hashed with bcryptjs in the backend.
- The frontend uses `localStorage` to keep track of login state.
- You may extend the project with sessions, JWTs, file uploads (the `uploads/` folder is reserved), or improved UI.

Feel free to modify and expand the portal according to your needs!
