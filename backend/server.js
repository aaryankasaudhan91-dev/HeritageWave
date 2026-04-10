require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors()); // Allows your React app to talk to this server
app.use(express.json());

// ==========================================
// 1. MONGODB CONNECTION
// ==========================================
// Use the MONGODB_URL from the .env file, or fallback to local only for dev
const MONGO_URI = process.env.MONGODB_URL || "mongodb://127.0.0.1:27017/heritageweave";

mongoose.connect(MONGO_URI)
    .then(() => console.log('✅ Connected to MongoDB Atlas successfully!'))
    .catch(err => {
        console.error('❌ MongoDB connection error:', err.message);
        console.log('⚠️ Running server without Database features.');
    });

// ==========================================
// 2. DATABASE SCHEMAS (STRUCTURE)
// ==========================================
// Schema for storing generated prompts
const HistorySchema = new mongoose.Schema({
    userEmail: String,
    originalPrompt: String,
    enrichedPrompt: String,
    contextTitle: String,
    contextDesc: String,
    riskScore: Number,
    imageUrl: String,
    createdAt: { type: Date, default: Date.now }
});
const History = mongoose.model('History', HistorySchema);

// Schema for the Help Center reports
const TicketSchema = new mongoose.Schema({
    userEmail: String,
    issueType: String,
    description: String,
    suggestion: String,
    createdAt: { type: Date, default: Date.now }
});
const Ticket = mongoose.model('Ticket', TicketSchema);

// ==========================================
// 3. API ENDPOINTS
// ==========================================

// A. Save a new generation (Called by Dashboard)
app.post('/api/history', async (req, res) => {
    try {
        const newHistory = new History(req.body);
        await newHistory.save();
        res.status(201).json({ message: "Generation saved to MongoDB!", data: newHistory });
    } catch (error) {
        res.status(500).json({ error: "Failed to save history" });
    }
});

// B. Get history for a specific user (Called by Profile)
app.get('/api/history/:email', async (req, res) => {
    try {
        const userHistory = await History.find({ userEmail: req.params.email }).sort({ createdAt: -1 });
        res.status(200).json(userHistory);
    } catch (error) {
        res.status(500).json({ error: "Failed to fetch history" });
    }
});

// C. Save a Help Center ticket (Called by Help Page)
app.post('/api/tickets', async (req, res) => {
    try {
        const newTicket = new Ticket(req.body);
        await newTicket.save();
        res.status(201).json({ message: "Ticket saved!" });
    } catch (error) {
        res.status(500).json({ error: "Failed to save ticket" });
    }
});

// Start the Server
const PORT = 5000;
app.listen(PORT, () => console.log(`🚀 Engine Backend running on http://localhost:${PORT}`));