const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const studentRoutes = require('./routes/studentRoutes');

dotenv.config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/students', studentRoutes);

app.get('/', (req, res) => {
    res.json({ message: 'Student CRUD API is ACTIVE' });
});

// Start Server FIRST, then connect DB
const PORT = process.env.PORT || 5001;

app.listen(PORT, async () => {
    console.log(`🚀 Server is live on http://localhost:${PORT}`);
    try {
        await connectDB();
        console.log("✅ MongoDB Connected...");
    } catch (err) {
        console.error("❌ MongoDB Connection Failed:", err.message);
    }
});