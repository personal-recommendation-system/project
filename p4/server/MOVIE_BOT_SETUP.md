# 🎬 Movie Recommendation Bot Setup Guide

## Overview

This is a specialized AI-powered movie recommendation bot that analyzes user mood and preferences to suggest perfect movies. The bot uses OpenAI's GPT-3.5-turbo for intelligent responses and maintains a database of movies with detailed metadata.

## Features

- 🎭 **Mood Detection**: Automatically detects user mood from messages
- 🎬 **Smart Recommendations**: Suggests movies based on mood, genre, actors, directors
- 💬 **Conversational AI**: Natural language interaction with movie expertise
- 📚 **Conversation History**: Persistent chat sessions with movie preferences
- 🎯 **Personalized**: Learns user preferences over time
- 🔍 **Advanced Search**: Filters by rating, year, streaming platform, etc.

## Prerequisites

- Node.js (version 16+)
- MongoDB running locally or accessible instance
- OpenAI API key
- Existing backend dependencies

## Step-by-Step Setup

### Step 1: Install Dependencies

```bash
cd p3/server
npm install openai uuid
```

### Step 2: Environment Configuration

Create a `.env` file in `p3/server/`:

```env
# Database Configuration
MONGODB_URI=mongodb://localhost:27017/movie-recommendations

# JWT Configuration
JWT_SECRET=your-super-secret-jwt-key-make-it-very-long-and-random-12345
JWT_EXPIRES_IN=7d

# OpenAI Configuration
OPENAI_API_KEY=your-openai-api-key-here

# Server Configuration
PORT=5000
NODE_ENV=development

# CORS Configuration
CORS_ORIGIN=http://localhost:3000
```

### Step 3: Start MongoDB

**Windows:**
```bash
net start MongoDB
```

**macOS:**
```bash
brew services start mongodb-community
```

**Linux:**
```bash
sudo systemctl start mongod
```

### Step 4: Seed Movie Database

Populate the database with sample movies:

```bash
node seedMovies.js
```

Expected output:
```
🎬 Starting movie database seeding...
✅ Connected to MongoDB
🗑️ Cleared existing movies
✅ Inserted 15 movies
🎉 Movie database seeding completed successfully!

📊 Sample movies added:
- The Shawshank Redemption (1994) - Drama
- The Godfather (1972) - Crime, Drama
- The Dark Knight (2008) - Action, Crime, Drama
...
```

### Step 5: Test the Movie Bot

Run the comprehensive test:

```bash
node test-movie-bot.js
```

Expected output:
```
🎬 Testing Movie Recommendation Bot...

📡 Connecting to MongoDB...
✅ Connected to MongoDB

🧪 Test 1: Creating new movie session...
✅ Movie session created: abc123-def456-ghi789

🧪 Test 2: Testing happy mood recommendation...
✅ Happy mood message sent!
🎭 Detected mood: happy
💬 AI Response: I'm excited to help you find something uplifting! Based on your happy mood...
🎬 Movie recommendations: 3 movies
   - The Lion King (1994) - Rating: 8.5/10
   - Forrest Gump (1994) - Rating: 8.8/10
   - The Avengers (2012) - Rating: 8.0/10

🎉 All movie bot tests completed successfully!
🚀 Your Movie Recommendation Bot is working perfectly!
```

### Step 6: Start the Server

```bash
npm start
```

## API Endpoints

### Movie Recommendation Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/chat/send` | Send message and get movie recommendations |
| POST | `/api/chat/session` | Create new movie session |
| GET | `/api/chat/session/:sessionId` | Get movie conversation history |
| GET | `/api/chat/sessions` | Get all user movie sessions |
| PUT | `/api/chat/session/:sessionId/preferences` | Update user preferences |
| DELETE | `/api/chat/session/:sessionId` | Delete movie session |
| DELETE | `/api/chat/session/:sessionId/history` | Clear conversation history |

### Example API Usage

#### Send Movie Request
```bash
curl -X POST http://localhost:5000/api/chat/send \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "message": "I want to watch something romantic for date night",
    "sessionId": "optional-session-id",
    "messageId": "msg-001"
  }'
```

#### Response Example
```json
{
  "success": true,
  "data": {
    "messageId": "msg-001",
    "reply": "Perfect! For a romantic date night, I'd recommend these beautiful films...",
    "sessionId": "abc123-def456-ghi789",
    "currentMood": "romantic",
    "movieRecommendations": [
      {
        "_id": "507f1f77bcf86cd799439011",
        "title": "Casablanca",
        "year": 1942,
        "genre": ["Drama", "Romance", "War"],
        "director": "Michael Curtiz",
        "rating": 8.5,
        "plot": "A cynical expatriate American cafe owner..."
      }
    ]
  }
}
```

## Mood Detection

The bot automatically detects mood from user messages:

- **Happy**: "happy", "cheerful", "uplifting", "fun", "joyful"
- **Sad**: "sad", "melancholy", "emotional", "tearjerker"
- **Excited**: "exciting", "thrilling", "adrenaline", "action"
- **Romantic**: "romantic", "love", "relationship", "date night"
- **Thrilling**: "thriller", "suspense", "mystery", "edge-of-seat"
- **Mysterious**: "mystery", "enigma", "puzzle", "whodunit"
- **Inspiring**: "inspiring", "motivational", "uplifting", "triumph"
- **Funny**: "funny", "comedy", "hilarious", "laugh"
- **Dramatic**: "drama", "serious", "deep", "meaningful"
- **Action-packed**: "action", "explosive", "fight", "battle"
- **Relaxing**: "calm", "peaceful", "slow", "meditative"
- **Thought-provoking**: "deep", "philosophical", "complex", "intellectual"

## Frontend Integration

### React Component Example

```jsx
import React, { useState } from 'react';

const MovieBot = () => {
  const [message, setMessage] = useState('');
  const [response, setResponse] = useState('');
  const [recommendations, setRecommendations] = useState([]);

  const sendMessage = async () => {
    try {
      const res = await fetch('/api/chat/send', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          message,
          sessionId: 'current-session',
          messageId: Date.now().toString()
        })
      });

      const data = await res.json();
      setResponse(data.data.reply);
      setRecommendations(data.data.movieRecommendations);
    } catch (error) {
      console.error('Error:', error);
    }
  };

  return (
    <div className="movie-bot">
      <div className="chat-container">
        <div className="messages">
          {response && (
            <div className="ai-response">
              <p>{response}</p>
            </div>
          )}
        </div>
        
        <div className="recommendations">
          {recommendations.map(movie => (
            <div key={movie._id} className="movie-card">
              <h3>{movie.title} ({movie.year})</h3>
              <p>Genre: {movie.genre.join(', ')}</p>
              <p>Director: {movie.director}</p>
              <p>Rating: {movie.rating}/10</p>
              <p>{movie.plot}</p>
            </div>
          ))}
        </div>
        
        <div className="input-area">
          <input
            type="text"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tell me what kind of movie you want to watch..."
          />
          <button onClick={sendMessage}>Send</button>
        </div>
      </div>
    </div>
  );
};

export default MovieBot;
```

## Example Conversations

### Happy Mood Request
**User:** "I want to watch something happy and uplifting today!"
**Bot:** "I'm excited to help you find something uplifting! Based on your happy mood, I'd recommend these feel-good films that will brighten your day..."

### Thriller Request
**User:** "I need something thrilling and suspenseful to watch tonight"
**Bot:** "Perfect! For a thrilling night, I'd suggest these edge-of-your-seat movies that will keep you on the edge of your seat..."

### Romantic Request
**User:** "Looking for a romantic movie for date night"
**Bot:** "How wonderful! For a romantic date night, these beautiful films will set the perfect mood..."

## Troubleshooting

### Common Issues

1. **"No movies found"**
   - Run `node seedMovies.js` to populate the database
   - Check MongoDB connection

2. **"Invalid OpenAI API key"**
   - Verify OPENAI_API_KEY in .env file
   - Check API key is active and has credits

3. **"MongoDB connection failed"**
   - Ensure MongoDB is running
   - Check MONGODB_URI in .env file

4. **"Rate limit exceeded"**
   - Wait a few minutes before retrying
   - Check OpenAI account usage limits

## Production Deployment

1. **Environment Variables:**
   ```env
   NODE_ENV=production
   MONGODB_URI=your-production-mongodb-uri
   OPENAI_API_KEY=your-production-openai-key
   ```

2. **Database:**
   - Use production MongoDB instance
   - Set up proper indexing for performance
   - Implement backup strategies

3. **Security:**
   - Use HTTPS in production
   - Implement rate limiting
   - Set up proper CORS policies
   - Monitor API usage

## Success Indicators

✅ **Movie bot is working correctly when:**
- Test script runs without errors
- Server starts without crashes
- API endpoints return movie recommendations
- Mood detection works accurately
- Database stores conversation history
- AI responses are relevant and engaging

Your Movie Recommendation Bot is now ready to help users discover their perfect movies! 🎬✨


