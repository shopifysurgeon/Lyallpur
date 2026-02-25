from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI()

# Create a router with the /api prefix
api_router = APIRouter(prefix="/api")

# Define Models
class BulkOrderQuote(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    phone: str
    email: Optional[str] = None
    event_type: str
    event_date: str
    quantity: str
    special_requirements: Optional[str] = None
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class BulkOrderCreate(BaseModel):
    name: str
    phone: str
    email: Optional[str] = None
    event_type: str
    event_date: str
    quantity: str
    special_requirements: Optional[str] = None

class ContactMessage(BaseModel):
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: str
    phone: Optional[str] = None
    message: str
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class ContactMessageCreate(BaseModel):
    name: str
    email: str
    phone: Optional[str] = None
    message: str

# Testimonials data (static for now)
TESTIMONIALS = [
    {
        "id": "1",
        "name": "Rajinder Singh",
        "location": "Banur",
        "rating": 5,
        "text": "Best sweets in the region! The gulab jamun and barfi are absolutely divine. Been ordering from Lyallpur Sweets for all our family functions since 10 years.",
        "avatar": "RS"
    },
    {
        "id": "2",
        "name": "Priya Sharma",
        "location": "Chandigarh",
        "rating": 5,
        "text": "Amazing quality and authentic taste! We ordered 50kg of ladoos for our wedding and everyone loved it. Highly recommend their bulk order service.",
        "avatar": "PS"
    },
    {
        "id": "3",
        "name": "Gurpreet Kaur",
        "location": "Mohali",
        "rating": 5,
        "text": "The South Indian food is as good as Chennai! Clean restaurant with great ambiance. The dosas are crispy and chutneys are fresh.",
        "avatar": "GK"
    },
    {
        "id": "4",
        "name": "Amit Verma",
        "location": "Zirakpur",
        "rating": 5,
        "text": "100% pure desi ghee sweets - you can taste the difference. The milk badam and rabri are must-try items. Great service too!",
        "avatar": "AV"
    }
]

# Menu data (static)
MENU_DATA = {
    "sweets": {
        "name": "Sweets",
        "items": [
            {"name": "Gulab Jamun", "price": "₹40/pc", "description": "Soft, spongy balls soaked in sugar syrup", "bestseller": True},
            {"name": "Rasgulla", "price": "₹35/pc", "description": "Light and spongy cottage cheese balls"},
            {"name": "Kaju Katli", "price": "₹800/kg", "description": "Premium cashew fudge with silver foil", "bestseller": True},
            {"name": "Besan Ladoo", "price": "₹500/kg", "description": "Traditional gram flour ladoos with pure ghee"},
            {"name": "Motichoor Ladoo", "price": "₹450/kg", "description": "Tiny sweet pearls of gram flour", "bestseller": True},
            {"name": "Barfi Assorted", "price": "₹600/kg", "description": "Mixed variety of premium barfis"},
            {"name": "Peda", "price": "₹500/kg", "description": "Classic milk-based sweet"},
            {"name": "Jalebi", "price": "₹300/kg", "description": "Crispy, syrup-soaked spirals"}
        ]
    },
    "snacks": {
        "name": "Snacks & Chaat",
        "items": [
            {"name": "Samosa", "price": "₹25/pc", "description": "Crispy pastry with spiced potato filling", "bestseller": True},
            {"name": "Kachori", "price": "₹30/pc", "description": "Deep-fried snack with dal filling"},
            {"name": "Pav Bhaji", "price": "₹80", "description": "Buttery bread with spiced vegetable mash"},
            {"name": "Gol Gappa", "price": "₹40/plate", "description": "Crispy puris with tangy water"},
            {"name": "Aloo Tikki", "price": "₹50", "description": "Spiced potato patties with chutneys", "bestseller": True},
            {"name": "Papdi Chaat", "price": "₹60", "description": "Crispy wafers with yogurt and chutneys"},
            {"name": "Dahi Bhalla", "price": "₹60", "description": "Soft lentil dumplings in yogurt"}
        ]
    },
    "south_indian": {
        "name": "South Indian",
        "items": [
            {"name": "Masala Dosa", "price": "₹80", "description": "Crispy crepe with potato filling", "bestseller": True},
            {"name": "Plain Dosa", "price": "₹60", "description": "Classic rice crepe"},
            {"name": "Idli Sambhar", "price": "₹50", "description": "Steamed rice cakes with lentil soup"},
            {"name": "Medu Vada", "price": "₹40", "description": "Crispy lentil doughnuts"},
            {"name": "Uttapam", "price": "₹70", "description": "Thick pancake with vegetables"},
            {"name": "Rava Dosa", "price": "₹70", "description": "Crispy semolina crepe", "bestseller": True},
            {"name": "Set Dosa", "price": "₹60", "description": "Soft, spongy mini dosas"}
        ]
    },
    "main_course": {
        "name": "Main Course",
        "items": [
            {"name": "Paneer Butter Masala", "price": "₹180", "description": "Cottage cheese in rich tomato gravy", "bestseller": True},
            {"name": "Dal Makhani", "price": "₹150", "description": "Creamy black lentils"},
            {"name": "Chole Bhature", "price": "₹100", "description": "Spiced chickpeas with fried bread", "bestseller": True},
            {"name": "Kadai Paneer", "price": "₹180", "description": "Paneer with bell peppers"},
            {"name": "Mix Veg", "price": "₹140", "description": "Assorted vegetables in gravy"},
            {"name": "Shahi Paneer", "price": "₹190", "description": "Royal paneer in cashew gravy"},
            {"name": "Butter Naan", "price": "₹40", "description": "Soft bread brushed with butter"},
            {"name": "Tandoori Roti", "price": "₹20", "description": "Whole wheat bread from tandoor"}
        ]
    },
    "beverages": {
        "name": "Beverages",
        "items": [
            {"name": "Sweet Lassi", "price": "₹50", "description": "Creamy yogurt drink", "bestseller": True},
            {"name": "Mango Lassi", "price": "₹70", "description": "Mango flavored yogurt drink"},
            {"name": "Badam Milk", "price": "₹80", "description": "Almond flavored milk", "bestseller": True},
            {"name": "Rabri", "price": "₹90", "description": "Thickened sweet milk dessert"},
            {"name": "Cold Coffee", "price": "₹60", "description": "Chilled coffee with ice cream"},
            {"name": "Fresh Lime Soda", "price": "₹40", "description": "Refreshing lime drink"},
            {"name": "Masala Chai", "price": "₹20", "description": "Spiced Indian tea"}
        ]
    }
}

# API Routes
@api_router.get("/")
async def root():
    return {"message": "Lyallpur Sweets API"}

@api_router.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.now(timezone.utc).isoformat()}

@api_router.post("/bulk-order", response_model=dict)
async def create_bulk_order(order: BulkOrderCreate):
    order_obj = BulkOrderQuote(**order.model_dump())
    doc = order_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.bulk_orders.insert_one(doc)
    
    return {
        "success": True,
        "message": "Your bulk order request has been submitted successfully! We will contact you shortly.",
        "order_id": order_obj.id
    }

@api_router.get("/bulk-orders", response_model=List[dict])
async def get_bulk_orders():
    orders = await db.bulk_orders.find({}, {"_id": 0}).to_list(100)
    return orders

@api_router.post("/contact", response_model=dict)
async def create_contact_message(message: ContactMessageCreate):
    msg_obj = ContactMessage(**message.model_dump())
    doc = msg_obj.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    
    await db.contact_messages.insert_one(doc)
    
    return {
        "success": True,
        "message": "Your message has been sent successfully! We will get back to you soon.",
        "message_id": msg_obj.id
    }

@api_router.get("/testimonials", response_model=List[dict])
async def get_testimonials():
    return TESTIMONIALS

@api_router.get("/menu", response_model=dict)
async def get_menu():
    return MENU_DATA

# Include the router in the main app
app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
