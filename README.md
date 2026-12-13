# Notion Clone

A web-based productivity and workspace management application inspired by [Notion](https://www.notion.com/). This project allows users to create personal workspaces, organize pages, manage content, and keep their work private through user authentication.

## Features

### User Authentication
- User registration with name, email, and password.
- Secure password hashing using bcrypt.
- User login and logout.
- Session-based authentication.
- Persistent login sessions using MongoDB.
- Protected routes to prevent unauthorized access.

### Workspace Management
- Create multiple workspaces.
- View all personal workspaces.
- Rename existing workspaces.
- Delete workspaces.
- Automatically delete associated pages when a workspace is deleted.

### Page Management
- Create pages inside workspaces.
- Edit page titles and content.
- Delete pages.
- Mark and unmark pages as favorites.
- View favorite pages in a dedicated section.
- Search pages by title.
- Organize pages within their respective workspaces.

### User Interface
- Notion-inspired interface.
- Sidebar navigation for workspaces and pages.
- Dedicated workspace editing area.
- Landing, login, signup, and onboarding pages.
- Responsive layout using Tailwind CSS.

## Technology Stack

| Technology | Purpose |
|---|---|
| HTML5 | Frontend structure |
| Tailwind CSS | Styling and layout |
| JavaScript | Frontend functionality |
| Node.js | Backend runtime |
| Express.js | REST API and server |
| MongoDB | Database |
| Mongoose | Database modeling and operations |
| bcryptjs | Password hashing |
| Express Session | Session-based authentication |
| Connect Mongo | Persistent session storage |

## Project Structure

```text
Notion-Clone/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   ├── pageController.js
│   └── workspaceController.js
│
├── middleware/
│   └── authMiddleware.js
│
├── models/
│   ├── User.js
│   ├── Workspace.js
│   └── Page.js
│
├── routes/
│   ├── authRoutes.js
│   ├── pageRoutes.js
│   └── workspaceRoutes.js
│
├── public/
│   ├── images/
│   ├── js/
│   ├── index.html
│   ├── about.html
│   ├── features.html
│   ├── login.html
│   ├── signup.html
│   ├── onboarding.html
│   └── workspace.html
│
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── server.js
```

## Installation and Setup

### 1. Clone the Repository

```bash
git clone https://github.com/msaadtx/notion_clone.git
```

### 2. Navigate to the Project Directory

```bash
cd notion_clone
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the root directory.

Use the following configuration:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
SESSION_SECRET=your_random_secret_key
```

Replace the MongoDB URI with your MongoDB Atlas connection string and provide a strong, random session secret.

### 5. Start the Application

For development:

```bash
npm run dev
```

For normal execution:

```bash
npm start
```

### 6. Open the Application

Visit:

```text
http://localhost:3000
```

The application will connect to MongoDB and start the Express server.

## API Endpoints

All protected endpoints require an authenticated session.

### Authentication

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | Register a new user |
| POST | `/api/auth/login` | Log in |
| GET | `/api/auth/me` | Get current user |
| POST | `/api/auth/logout` | Log out |

### Workspaces

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/workspaces` | Create workspace |
| GET | `/api/workspaces` | Get user's workspaces |
| PUT | `/api/workspaces/:id` | Rename workspace |
| DELETE | `/api/workspaces/:id` | Delete workspace and its pages |

### Pages

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/pages` | Create a page |
| GET | `/api/pages/workspace/:workspaceId` | Get workspace pages |
| GET | `/api/pages/:id` | Get a specific page |
| PATCH | `/api/pages/:id` | Update page |
| DELETE | `/api/pages/:id` | Delete page |

Page search is supported through an optional query parameter:

```text
GET /api/pages/workspace/:workspaceId?search=keyword
```

## Database Models

The application uses three main MongoDB collections:

- **User:** Stores user information, email, and hashed passwords.
- **Workspace:** Stores workspace names and references their owners.
- **Page:** Stores page titles, content, favorite status, and associated workspaces.

Each workspace belongs to a specific user, and pages are associated with individual workspaces. This structure keeps user data separated.

## Security

- Passwords are hashed using bcryptjs before storage.
- Authentication is managed through server-side sessions.
- Sessions are stored in MongoDB using connect-mongo.
- HTTP-only session cookies are used.
- Protected API routes require authentication.
- Workspace and page operations verify ownership before allowing access.

## Future Improvements

- Rich-text editor with formatting options.
- Drag-and-drop page organization.
- Real-time collaboration.
- Page sharing and permissions.
- File and image attachments.
- More advanced search functionality.

## Author

**Muhammad Saad**

GitHub: [@msaadtx](https://github.com/msaadtx)

---

This project was developed as a learning project to explore full-stack web development, REST APIs, database integration, authentication, and CRUD operations.