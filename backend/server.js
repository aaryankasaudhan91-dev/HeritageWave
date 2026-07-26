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

const { GoogleGenerativeAI } = require("@google/generative-ai");
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY || "");

// ==========================================
// 3. API ENDPOINTS
// ==========================================

const axios = require('axios');

// 🌟 Generate Enriched Prompt with Gemini - ADVANCED MULTI-AGENT PIPELINE
app.post('/api/enrich', async (req, res) => {
    try {
        const { prompt } = req.body;
        if (!prompt) return res.status(400).json({ error: "Prompt is required" });

        const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

        // === PHASE 1: RAG & Dynamic Prompt Injection ===
        let searchContext = "";
        let contextTitle = "";
        try {
            const searchRes = await axios.get(`https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(prompt)}&utf8=&format=json&origin=*`, {
                headers: { 'User-Agent': 'HeritageWeaveAgent/1.0 (aaryankasaudhan91@gmail.com)' }
            });
            if (searchRes.data.query.search.length > 0) {
                contextTitle = searchRes.data.query.search[0].title;
                const snippetRes = await axios.get(`https://en.wikipedia.org/w/api.php?action=query&prop=extracts&exchars=400&explaintext=1&titles=${encodeURIComponent(contextTitle)}&format=json&origin=*`, {
                    headers: { 'User-Agent': 'HeritageWeaveAgent/1.0 (aaryankasaudhan91@gmail.com)' }
                });
                const pages = snippetRes.data.query.pages;
                const pageId = Object.keys(pages)[0];
                searchContext = pages[pageId].extract || "";
            }
        } catch (e) {
            console.error("RAG Wikipedia Error:", e.message);
        }

        // === PHASE 2: GENERATOR AGENT ===
        const generatorInstruction = `
You are the Generator Agent for an advanced cultural heritage Image AI. 
Your goal is to output a single, highly detailed image generation prompt.
Take the user's base prompt, optionally use the Wikipedia context, and inject diverse regional/temporal modifiers if the prompt is vague (e.g. if prompt is 'king', change to 'African King, Mali Empire' or similar).
Ensure the prompt includes lighting, style, and historical specifics. No conversational text.
OUTPUT EXACTLY the prompt text and nothing else.
        `;

        const generatorPrompt = `${generatorInstruction}\n\nWikipedia Context: ${searchContext}\n\nUser Base Prompt: ${prompt}\n\nEnriched Image Prompt:`;
        
        let genResult = await model.generateContent(generatorPrompt);
        let enrichedPrompt = genResult.response.text().trim();

        // === PHASE 3 & 4: IMAGE FETCH & CRITIC AGENT ===
        let attempt = 1;
        let finalImageBase64 = null;
        let criticNotes = "";
        let isApproved = false;

        while (attempt <= 2 && !isApproved) {
            console.log(`[Agent Pipeline] Attempt ${attempt}: Arbitrating image for "${enrichedPrompt.substring(0,30)}..."`);
            
            // 3. Fetch Image from Pollinations
            let cleanSafePrompt = enrichedPrompt.replace(/[\n\r]/g, " ").replace(/[^a-zA-Z0-9 ,.\-()]/g, "").substring(0, 800) || prompt;
            const seed = Math.floor(Math.random() * 1000000);
            let imageUrl = `https://image.pollinations.ai/prompt/${encodeURIComponent(cleanSafePrompt)}?width=512&height=512&nologo=true&seed=${seed}`;
            
            try {
                const imgRes = await axios.get(imageUrl, { responseType: 'arraybuffer' });
                finalImageBase64 = Buffer.from(imgRes.data).toString('base64');
            } catch (err) {
                console.error("Pollinations API primary prompt failed:", err.message);
                try {
                    let fallbackSafe = encodeURIComponent((prompt + " historical artifact").substring(0, 500));
                    imageUrl = `https://image.pollinations.ai/prompt/${fallbackSafe}?width=512&height=512&nologo=true&seed=${seed}`;
                    const imgResBackup = await axios.get(imageUrl, { responseType: 'arraybuffer' });
                    finalImageBase64 = Buffer.from(imgResBackup.data).toString('base64');
                } catch (fallbackErr) {
                    console.error("Pollinations backend completely failed:", fallbackErr.message);
                    finalImageBase64 = null; // Prevent total crash
                }
            }

            if (!finalImageBase64) {
                // If we absolutely cannot generate an image on the backend, skip Critic Agent
                isApproved = true;
                criticNotes = "Backend generation timeout. Critic bypassed; delegating to optimal client-side renderer.";
                break;
            }

            // 4. Critic Agent (Vision)
            const criticInstruction = `
You are the Critic Agent. You must evaluate the provided image and assess if it represents a historically authentic, culturally accurate depiction without Western-centric or modern anachronistic stereotypes.

Respond strictly in valid JSON format:
{
  "approved": boolean,
  "notes": "Explain why it is approved or what specific historical inaccuracies exist (e.g., European armor on an Aztec warrior).",
  "refinedPrompt": "If approved is false, provide a modified, highly-specific image generation prompt to fix the issues. If true, leave empty."
}
            `;
            
            const criticPayload = {
                contents: [{
                    role: "user", 
                    parts: [
                        { text: criticInstruction },
                        { text: `Original Intent/Context: ${enrichedPrompt}` },
                        {
                            inlineData: {
                                mimeType: "image/jpeg",
                                data: finalImageBase64
                            }
                        }
                    ]
                }],
                generationConfig: { responseMimeType: "application/json" }
            };

            try {
                const criticResult = await model.generateContent(criticPayload);
                const criticRaw = criticResult.response.text();
                const criticData = JSON.parse(criticRaw);

                criticNotes = criticData.notes;
                isApproved = criticData.approved;

                if (!isApproved && attempt < 2) {
                    console.log("[Agent Pipeline] Critic Rejected! Refining prompt...");
                    enrichedPrompt = criticData.refinedPrompt || enrichedPrompt + " Ensure highly accurate indigenous representation, no anachronisms.";
                }
            } catch (critErr) {
                console.error("Critic Vision Evaluation Error:", critErr.message);
                isApproved = true;
                criticNotes = "Critic Agent bypassed due to parsing failure. Assuming baseline validity.";
            }
            attempt++;
        }

        res.status(200).json({ 
            enrichedPrompt: enrichedPrompt,
            contextTitle: contextTitle || "Dynamic AI Generation",
            criticNotes: criticNotes,
            imageBase64: finalImageBase64 ? `data:image/jpeg;base64,${finalImageBase64}` : null
        });

    } catch (error) {
        console.error("Engine Error:", error.message);
        res.status(500).json({ error: "Failed to orchestrate AI engine." });
    }
});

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