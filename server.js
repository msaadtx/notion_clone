require('dotenv').config();

const express = require('express');
const path = require('path');
const session = require('express-session');
const mongoose = require('mongoose');
const MongoStore = require('connect-mongo').MongoStore;

const connectDB = require('./config/db');
const { protectPage } = require('./middleware/authMiddleware');

const authRoutes = require('./routes/authRoutes');
const workspaceRoutes = require('./routes/workspaceRoutes');
const pageRoutes = require('./routes/pageRoutes');

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

connectDB().then(() => {

    console.log('MongoDB connected successfully!');

    const mongoClient = mongoose.connection.getClient();

    app.use(session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,

        store: MongoStore.create({
            client: mongoClient,
            dbName: mongoose.connection.name
        }),

        cookie: {
            httpOnly: true,
            sameSite: 'lax',
            maxAge: 1000 * 60 * 60 * 24
        }
    }));

    app.use('/api/auth', authRoutes);
    app.use('/api/workspaces', workspaceRoutes);
    app.use('/api/pages', pageRoutes);

    app.get('/api/health', (req, res) => {
        res.json({
            message: 'Notion Clone server is working!'
        });
    });

    app.use('/api', (req, res) => {
        res.status(404).json({
            message: `Route ${req.method} ${req.originalUrl} not found`
        });
    });

    app.get('/workspace.html', protectPage, (req, res) => {
        res.sendFile(path.join(__dirname, 'public', 'workspace.html'));
    });

    app.use(express.static(path.join(__dirname, 'public')));

    const PORT = process.env.PORT || 3000;

    app.listen(PORT, () => {
        console.log(`Server running at http://localhost:${PORT}`);
    });

}).catch(error => {
    console.error('Server startup failed:', error);
    process.exit(1);
});
