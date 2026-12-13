
// 1. Import Express
const express = require('express');
const path = require('path');
const session = require('express-session');
const MongoStore = require('connect-mongo').MongoStore;
const authRoutes = require('./routes/authRoutes');
const workspaceRoutes = require('./routes/workspaceRoutes');
const pageRoutes = require('./routes/pageRoutes');

// 2. Create the Express application
const app = express();

// 3. Load environment variables from .env
require('dotenv').config();
const connectDB = require('./config/db');
// 4. Middleware
app.use(express.json()); 
app.use(express.urlencoded({ extended: true }));
app.use(session({
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({
        mongoUrl: process.env.MONGO_URI
    }),
    cookie: {
        httpOnly: true,
        maxAge: 1000 * 60 * 60 * 24 
    }
}));
app.use('/api/auth', authRoutes);
app.use('/api/workspaces', workspaceRoutes);
app.use('/api/pages', pageRoutes);
const protect = require('./middleware/authMiddleware');

// Protect workspace dashboard
app.get('/workspace.html', protect, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'workspace.html'));
});
// 5. Serve frontend files from the public folder
app.use(express.static(path.join(__dirname, 'public')));

// 6. Test route
app.get('/api/health', (req, res) => {
    res.json({
        message: 'Notion Clone server is working!'
    });
});

// 7. Route parameter example
// Example URL: /api/demo/pages/7
app.get('/api/demo/pages/:id', (req, res) => {
    res.json({
        way: 'Route parameter',
        pageId: req.params.id
    });
});

// 8. Query string example
// Example URL: /api/demo/search?title=MyPage
app.get('/api/demo/search', (req, res) => {
    res.json({
        way: 'Query string',
        title: req.query.title
    });
});

// 9. JSON body example
app.post('/api/demo/test', (req, res) => {
    res.status(201).json({
        way: 'JSON body',
        received: req.body
    });
});

// 10. URL-encoded form example
app.post('/api/demo/form', (req, res) => {
    res.json({
        way: 'HTML form body',
        received: req.body
    });
});

// 11. Start the server
const PORT = process.env.PORT || 3000;

connectDB().then(() => {
    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });
});