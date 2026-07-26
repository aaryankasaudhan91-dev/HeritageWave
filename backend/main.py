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

model = genai.GenerativeModel('gemini-2.5-flash')

def culturally_arbitrate_prompt(user_prompt: str) -> str:
    system_instruction = """
    You are an expert Cultural Historian and Prompt Engineer for an advanced image generation pipeline.
    Your goal is to transform simple or generic user prompts into highly accurate, rich, and culturally authentic image generation prompts.

    CRITICAL INSTRUCTIONS:
    1. Historical Accuracy: Identify the requested historical/cultural context. Replace generic terms with period-accurate specifics (e.g., replace "old clothes" with "traditional 10th-century Chola dynasty silk garments", replace "sword" with "Khanda or Rajput Talwar").
    2. Visual Richness: Add vivid descriptions of lighting, atmosphere, architectural styles, textures, and artistic mediums (e.g., "cinematic lighting", "intricate stone carvings", "photorealistic 8k render", "volumetric fog").
    3. De-bias: Actively prevent Western-centric defaults or stereotypes. Ensure diverse, respectful, and authentic representations of global heritage.
    4. Image-Gen Optimized: Structure the output as a highly descriptive, comma-separated list of visual elements, optimized for models like Midjourney or Stable Diffusion.

    OUTPUT FORMAT: Return ONLY the final, enriched prompt string. Do not include any conversational filler, quotes, or explanations.
    """
    
    full_prompt = f"{system_instruction}\n\nOriginal User Prompt: {user_prompt}\n\nEnriched Image Generation Prompt:"
    
    try:
        response = model.generate_content(
            full_prompt,
            generation_config=genai.types.GenerationConfig(
                temperature=0.7,
                top_p=0.9,
            )
        )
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