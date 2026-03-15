from fastapi import APIRouter, HTTPException
from pydantic import BaseModel, EmailStr
from datetime import datetime
from typing import Optional
import os
import logging

# Google Sheets imports
from google.oauth2 import service_account
from googleapiclient.discovery import build
from googleapiclient.errors import HttpError

logger = logging.getLogger(__name__)
router = APIRouter()

# Google Sheets Configuration
SCOPES = ['https://www.googleapis.com/auth/spreadsheets']
SPREADSHEET_ID = os.environ.get('GOOGLE_SPREADSHEET_ID', '')
SHEET_NAME = 'Consultations'

class ConsultationRequest(BaseModel):
    name: str
    email: EmailStr
    phone: str
    customerType: str
    propertyType: Optional[str] = None
    preferredDate: Optional[str] = None
    message: Optional[str] = None

def get_google_sheets_service():
    """Initialize Google Sheets service with credentials"""
    try:
        # Check if credentials file exists
        creds_path = os.environ.get('GOOGLE_APPLICATION_CREDENTIALS')
        if not creds_path or not os.path.exists(creds_path):
            logger.warning("Google Sheets credentials not configured")
            return None
            
        credentials = service_account.Credentials.from_service_account_file(
            creds_path, 
            scopes=SCOPES
        )
        service = build('sheets', 'v4', credentials=credentials)
        return service
    except Exception as e:
        logger.error(f"Failed to initialize Google Sheets service: {str(e)}")
        return None

def append_to_sheet(data: dict):
    """Append consultation data to Google Sheet"""
    try:
        service = get_google_sheets_service()
        if not service or not SPREADSHEET_ID:
            logger.warning("Google Sheets not configured, skipping append")
            return False
            
        # Prepare row data
        timestamp = datetime.utcnow().strftime('%Y-%m-%d %H:%M:%S UTC')
        row = [
            timestamp,
            data.get('name', ''),
            data.get('email', ''),
            data.get('phone', ''),
            data.get('customerType', ''),
            data.get('propertyType', ''),
            data.get('preferredDate', ''),
            data.get('message', '')
        ]
        
        # Append to sheet
        body = {'values': [row]}
        result = service.spreadsheets().values().append(
            spreadsheetId=SPREADSHEET_ID,
            range=f'{SHEET_NAME}!A:H',
            valueInputOption='RAW',
            insertDataOption='INSERT_ROWS',
            body=body
        ).execute()
        
        logger.info(f"Successfully added consultation request to Google Sheets: {result.get('updates', {})}")
        return True
        
    except HttpError as e:
        logger.error(f"Google Sheets API error: {str(e)}")
        return False
    except Exception as e:
        logger.error(f"Error appending to sheet: {str(e)}")
        return False

def initialize_sheet_headers():
    """Initialize Google Sheet with headers if not exists"""
    try:
        service = get_google_sheets_service()
        if not service or not SPREADSHEET_ID:
            return False
            
        # Check if headers exist
        result = service.spreadsheets().values().get(
            spreadsheetId=SPREADSHEET_ID,
            range=f'{SHEET_NAME}!A1:H1'
        ).execute()
        
        values = result.get('values', [])
        
        # If no headers, add them
        if not values:
            headers = [['Timestamp', 'Name', 'Email', 'Phone', 'Customer Type', 'Property Type', 'Preferred Date', 'Message']]
            body = {'values': headers}
            service.spreadsheets().values().update(
                spreadsheetId=SPREADSHEET_ID,
                range=f'{SHEET_NAME}!A1:H1',
                valueInputOption='RAW',
                body=body
            ).execute()
            logger.info("Initialized Google Sheet headers")
            
        return True
        
    except Exception as e:
        logger.error(f"Error initializing sheet headers: {str(e)}")
        return False

@router.post("/consultation")
async def submit_consultation(request: ConsultationRequest):
    """
    Submit a consultation request and save to Google Sheets
    """
    try:
        # Convert request to dict
        data = request.dict()
        
        # Try to append to Google Sheets
        sheets_success = append_to_sheet(data)
        
        if not sheets_success:
            # If Google Sheets fails, still return success but log the issue
            logger.warning("Google Sheets integration not available, consultation data not saved")
        
        return {
            "success": True,
            "message": "Consultation request submitted successfully",
            "data": {
                "name": request.name,
                "email": request.email,
                "customerType": request.customerType
            },
            "sheets_saved": sheets_success
        }
        
    except Exception as e:
        logger.error(f"Error submitting consultation: {str(e)}")
        raise HTTPException(status_code=500, detail="Failed to submit consultation request")

@router.get("/consultation/test")
async def test_sheets_connection():
    """Test Google Sheets connection"""
    try:
        service = get_google_sheets_service()
        if not service:
            return {
                "connected": False,
                "message": "Google Sheets credentials not configured"
            }
            
        if not SPREADSHEET_ID:
            return {
                "connected": False,
                "message": "Spreadsheet ID not configured"
            }
            
        # Try to read from sheet
        result = service.spreadsheets().get(
            spreadsheetId=SPREADSHEET_ID
        ).execute()
        
        return {
            "connected": True,
            "message": "Google Sheets connection successful",
            "spreadsheet_title": result.get('properties', {}).get('title', 'Unknown')
        }
        
    except Exception as e:
        return {
            "connected": False,
            "message": f"Connection failed: {str(e)}"
        }
