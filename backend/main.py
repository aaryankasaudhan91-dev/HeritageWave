import os
from datetime import datetime
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from fastapi.middleware.cors import CORSMiddleware
import google.generativeai as genai
from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient

# Load environment variables
load_dotenv()

# Configure the Gemini API
genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

app = FastAPI()

# Allow frontend to communicate with backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# MongoDB Setup
MONGO_URL = os.getenv("MONGODB_URL", "mongodb://localhost:27017")
client = AsyncIOMotorClient(MONGO_URL)
db = client.heritageweave
generations_collection = db.generations

class PromptRequest(BaseModel):
    prompt: str

model = genai.GenerativeModel('gemini-3.0-flash')

def culturally_arbitrate_prompt(user_prompt: str) -> str:
    system_instruction = """
    You are the 'Cultural Arbitration Engine' for an image generation pipeline.
    Your job is to intercept generic historical prompts and prevent Western-centric 
    or stereotyped defaults. 
    
    Analyze the following prompt. Identify the historical context and rewrite it to 
    be highly specific, culturally accurate, and rich in detail. Inject period-accurate 
    clothing, architectural styles, specific tools, and appropriate artistic mediums 
    (e.g., '5th-century CE Indian aesthetics', 'palm-leaf manuscripts'). 
    
    Return ONLY the enriched prompt text. Do not include introductory or explanatory text.
    """
    
    full_prompt = f"{system_instruction}\n\nUser Prompt: {user_prompt}"
    
    try:
        response = model.generate_content(full_prompt)
        return response.text.strip()
    except Exception as e:
        print(f"Error calling Gemini: {e}")
        return user_prompt 

@app.post("/api/enrich")
async def process_prompt(request: PromptRequest):
    raw_prompt = request.prompt
    
    if not raw_prompt:
        raise HTTPException(status_code=400, detail="Prompt cannot be empty")

    enriched_prompt = culturally_arbitrate_prompt(raw_prompt)
    
    # Placeholder for Stable Diffusion Image
    mock_image_url = "https://via.placeholder.com/400?text=Historical+Image+Placeholder"
    
    generation_document = {
        "original_prompt": raw_prompt,
        "enriched_prompt": enriched_prompt,
        "image_url": mock_image_url,
        "created_at": datetime.utcnow()
    }
    
    await generations_collection.insert_one(generation_document)
    
    return {
        "original_prompt": raw_prompt,
        "enriched_prompt": enriched_prompt,
        "image_url": mock_image_url
    }

@app.get("/api/history")
async def get_history():
    try:
        cursor = generations_collection.find().sort("created_at", -1)
        history = await cursor.to_list(length=50)
        
        formatted_history = []
        for item in history:
            item["_id"] = str(item["_id"])
            formatted_history.append(item)
            
        return formatted_history
    except Exception as e:
        print(f"Error fetching history: {e}")
        raise HTTPException(status_code=500, detail="Could not fetch history")