from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
from datetime import datetime, timedelta
import json
import os

app = Flask(__name__, static_folder='.')
CORS(app)  # Enable CORS for all routes

# Mock database
users = []
events = [
    {
        "id": 1,
        "title": "Google Hackathon 2025",
        "category": "hackathon",
        "date": "2025-10-25",
        "time": "10:00 AM",
        "location": "CS Building, Room 101",
        "description": "24-hour hackathon with Google technologies. Win amazing prizes!",
        "organizer": "Google Developer Group",
        "attendees": 124,
        "capacity": 150,
        "tags": ["coding", "google", "competition"],
        "rsvps": []
    },
    {
        "id": 2,
        "title": "Data Science Workshop",
        "category": "workshop",
        "date": "2025-10-20",
        "time": "2:00 PM",
        "location": "Online - Zoom",
        "description": "Learn data analysis with Python and machine learning basics.",
        "organizer": "Data Science Club",
        "attendees": 87,
        "capacity": 100,
        "tags": ["data", "python", "machine-learning"],
        "rsvps": []
    },
    {
        "id": 3,
        "title": "Career Fair 2025",
        "category": "career",
        "date": "2025-10-28",
        "time": "9:00 AM - 4:00 PM",
        "location": "Main Hall",
        "description": "Connect with top tech companies and find internship opportunities.",
        "organizer": "Career Services",
        "attendees": 342,
        "capacity": 500,
        "tags": ["career", "networking", "jobs"],
        "rsvps": []
    }
]

# Home route - serve the main HTML file
@app.route('/')
def home():
    return send_from_directory('.', 'index.html')

# Serve static files
@app.route('/<path:path>')
def serve_static(path):
    return send_from_directory('.', path)

# API Routes
@app.route('/api/events', methods=['GET'])
def get_events():
    """Get all events with optional filtering"""
    category = request.args.get('category')
    
    if category and category != 'all':
        filtered_events = [event for event in events if event['category'] == category]
        return jsonify(filtered_events)
    
    return jsonify(events)

@app.route('/api/events/<int:event_id>', methods=['GET'])
def get_event(event_id):
    """Get a specific event by ID"""
    event = next((e for e in events if e['id'] == event_id), None)
    
    if event:
        return jsonify(event)
    else:
        return jsonify({"error": "Event not found"}), 404

@app.route('/api/events/rsvp', methods=['POST'])
def rsvp_to_event():
    """RSVP to an event"""
    data = request.json
    
    if not data or 'eventId' not in data or 'userId' not in data:
        return jsonify({"success": False, "message": "Missing required fields"}), 400
    
    event_id = data['eventId']
    user_id = data['userId']
    
    # Find the event
    event = next((e for e in events if e['id'] == event_id), None)
    
    if not event:
        return jsonify({"success": False, "message": "Event not found"}), 404
    
    # Check if event is full
    if event['attendees'] >= event['capacity']:
        return jsonify({"success": False, "message": "Event is full"}), 400
    
    # Check if user already RSVPed
    if user_id in event['rsvps']:
        return jsonify({"success": False, "message": "Already RSVPed to this event"}), 400
    
    # Add RSVP
    event['rsvps'].append(user_id)
    event['attendees'] += 1
    
    return jsonify({
        "success": True,
        "message": "Successfully RSVPed to event",
        "event": {
            "id": event['id'],
            "title": event['title'],
            "attendees": event['attendees'],
            "capacity": event['capacity']
        }
    })

@app.route('/api/events', methods=['POST'])
def create_event():
    """Create a new event (for organizers)"""
    data = request.json
    
    # Validate required fields
    required_fields = ['title', 'category', 'date', 'time', 'location', 'description', 'organizer']
    for field in required_fields:
      
           if field not in data:
            return jsonify({"success": False, "message": f"Missing required field: {field}"}), 400
    