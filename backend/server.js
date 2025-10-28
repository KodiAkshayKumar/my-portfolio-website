require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

const app = express();
const PORT = process.env.PORT || 5000;

// Connect to the database (ensure process.env.MONGO_URI is defined in your backend .env)
connectDB(process.env.MONGO_URI);

app.use(express.json());

// --- CORS Configuration ---
// 1. Check your frontend port and update the default if necessary
const FRONTEND_URL = process.env.FRONTEND_URL || 'http://localhost:3001'; 
console.log(`CORS origin set to: ${FRONTEND_URL}`);

// 2. Configure CORS to accept requests from the frontend
app.use(cors({ 
    origin: FRONTEND_URL,
    credentials: true, // Allow cookies to be sent
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE', // Allow all necessary HTTP methods
    optionsSuccessStatus: 204 // Standard status for successful OPTIONS request
}));

// Routes
app.use('/api', require('./routes/api'));

// Simple health check
app.get('/', (req, res) => res.send('Akshay Portfolio API running'));

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));