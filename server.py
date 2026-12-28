import asyncio
import logging
import os
import uuid
from contextlib import suppress
from datetime import datetime, timezone
from pathlib import Path
from typing import List, Optional

from dotenv import load_dotenv
from fastapi import APIRouter, FastAPI, Query
from pymongo import ASCENDING, DESCENDING, IndexModel
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, Field

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

INDEXES: dict[str, list[IndexModel]] = {
    "bookings": [
        IndexModel([("created_at", DESCENDING)], name="created_at_desc"),
    ],
}


async def ensure_indexes() -> None:
    for collection, models in INDEXES.items():
        for model in models:
            try:
                await db[collection].create_indexes([model])
            except Exception as exc:
                logging.getLogger(__name__).error("ensure_indexes(%s): %s", collection, exc)


app = FastAPI()
api_router = APIRouter(prefix="/api")


class BookingCreate(BaseModel):
    name: str
    phone: str
    age: Optional[int] = None
    goal: str
    mode: str
    notes: Optional[str] = None


class Booking(BookingCreate):
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

from fastapi import Header, HTTPException

ADMIN_PASSWORD = os.environ.get('ADMIN_PASSWORD', 'khadija2026')


def require_admin_password(password: str) -> None:
    if not ADMIN_PASSWORD or password != ADMIN_PASSWORD:
        raise HTTPException(status_code=401, detail='Unauthorized')


class SettingsModel(BaseModel):
    whatsapp_number: str = ''


class SettingsUpdate(BaseModel):
    password: str
    whatsapp_number: str


@api_router.get("/")
async def root():
    return {"message": "Dr. Khadija Nutrition API"}


@api_router.get("/settings", response_model=SettingsModel)
async def get_settings():
    doc = await db.settings.find_one({"key": "site"}) or {}
    return SettingsModel(whatsapp_number=doc.get('whatsapp_number', ''))


@api_router.put("/settings", response_model=SettingsModel)
async def update_settings(input: SettingsUpdate):
    require_admin_password(input.password)
    await db.settings.update_one(
        {"key": "site"},
        {"$set": {"whatsapp_number": input.whatsapp_number}},
        upsert=True,
    )
    return SettingsModel(whatsapp_number=input.whatsapp_number)


@api_router.post("/bookings", response_model=Booking)
async def create_booking(input: BookingCreate):
    obj = Booking(**input.model_dump())
    doc = obj.model_dump()
    doc["created_at"] = doc["created_at"].isoformat()
    await db.bookings.insert_one(doc)
    return obj


@api_router.get("/bookings", response_model=List[Booking])
async def list_bookings(limit: int = Query(50, ge=1, le=200), x_admin_pass: str = Header(default='')):
    require_admin_password(x_admin_pass)
    docs = await db.bookings.find({}, {"_id": 0}).sort("created_at", -1).limit(limit).to_list(limit)
    for d in docs:
        if isinstance(d.get("created_at"), str):
            d["created_at"] = datetime.fromisoformat(d["created_at"])
    return [Booking(**d) for d in docs]


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(level=logging.INFO)


@app.on_event("startup")
async def start_index_build():
    app.state.index_task = asyncio.create_task(ensure_indexes())


@app.on_event("shutdown")
async def shutdown_db_client():
    app.state.index_task.cancel()
    with suppress(asyncio.CancelledError):
        await app.state.index_task
    client.close()

from fastapi.responses import FileResponse
@app.get('/')
def home():
    return FileResponse('index.html')
