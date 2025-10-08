/**
 * Simple Movie Recommendation Bot
 * Works without external APIs for testing
 */

require('dotenv').config();
const mongoose = require('mongoose');
const MovieConversation = require('./models/MovieConversation');
const { v4: uuidv4 } = require('uuid');

// Sample movies database
const SAMPLE_MOVIES = {
  'happy': [
    { Title: 'The Hangover', Year: '2009', Genre: 'Comedy', Director: 'Todd Phillips', Plot: 'Three friends wake up from a bachelor party in Las Vegas with no memory of the previous night.', imdbRating: '7.7', imdbID: 'tt1119646' },
    { Title: 'Superbad', Year: '2007', Genre: 'Comedy', Director: 'Greg Mottola', Plot: 'Two co-dependent high school seniors are forced to deal with separation anxiety after their plan to stage a booze-soaked party goes awry.', imdbRating: '7.6', imdbID: 'tt0829482' },
    { Title: 'Anchorman', Year: '2004', Genre: 'Comedy', Director: 'Adam McKay', Plot: 'Ron Burgundy is San Diego\'s top-rated newsman in the male-dominated broadcasting of the 1970s.', imdbRating: '7.2', imdbID: 'tt0357413' }
  ],
  'romantic': [
    { Title: 'The Notebook', Year: '2004', Genre: 'Romance', Director: 'Nick Cassavetes', Plot: 'A poor yet passionate young man falls in love with a rich young woman.', imdbRating: '7.8', imdbID: 'tt0332280' },
    { Title: 'Casablanca', Year: '1942', Genre: 'Romance', Director: 'Michael Curtiz', Plot: 'A cynical expatriate American cafe owner struggles to decide whether to help his former lover.', imdbRating: '8.5', imdbID: 'tt0034583' },
    { Title: 'Titanic', Year: '1997', Genre: 'Romance', Director: 'James Cameron', Plot: 'A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the ill-fated R.M.S. Titanic.', imdbRating: '7.9', imdbID: 'tt0120338' }
  ],
  'action': [
    { Title: 'The Dark Knight', Year: '2008', Genre: 'Action', Director: 'Christopher Nolan', Plot: 'When the menace known as the Joker wreaks havoc and chaos on the people of Gotham.', imdbRating: '9.0', imdbID: 'tt0468569' },
    { Title: 'Mad Max: Fury Road', Year: '2015', Genre: 'Action', Director: 'George Miller', Plot: 'In a post-apocalyptic wasteland, Max teams up with a mysterious warrior to escape from a tyrannical warlord.', imdbRating: '8.1', imdbID: 'tt1392190' },
    { Title: 'John Wick', Year: '2014', Genre: 'Action', Director: 'Chad Stahelski', Plot: 'An ex-hit-man comes out of retirement to track down the gangsters that took everything from him.', imdbRating: '7.4', imdbID: 'tt2911666' }
  ],
  'drama': [
    { Title: 'The Shawshank Redemption', Year: '1994', Genre: 'Drama', Director: 'Frank Darabont', Plot: 'Two imprisoned men bond over a number of years, finding solace and eventual redemption.', imdbRating: '9.3', imdbID: 'tt0111161' },
    { Title: 'Forrest Gump', Year: '1994', Genre: 'Drama', Director: 'Robert Zemeckis', Plot: 'The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal unfold from the perspective of an Alabama man.', imdbRating: '8.8', imdbID: 'tt0109830' },
    { Title: 'The Godfather', Year: '1972', Genre: 'Drama', Director: 'Francis Ford Coppola', Plot: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.', imdbRating: '9.2', imdbID: 'tt0068646' }
  ]
};

class SimpleMovieBot {
  // Analyze user message for mood
  static analyzeUserMessage(message) {
    const moodKeywords = {
      'happy': ['happy', 'cheerful', 'uplifting', 'fun', 'joyful', 'light', 'feel-good', 'funny', 'comedy'],
      'romantic': ['romantic', 'love', 'relationship', 'date night', 'couple', 'sweet'],
      'action': ['exciting', 'thrilling', 'adrenaline', 'action', 'fast-paced', 'intense', 'explosive'],
      'drama': ['drama', 'serious', 'deep', 'meaningful', 'powerful', 'emotional']
    };

    const lowerMessage = message.toLowerCase();
    for (const [mood, keywords] of Object.entries(moodKeywords)) {
      if (keywords.some(keyword => lowerMessage.includes(keyword))) {
        return mood;
      }
    }
    return 'drama'; // Default fallback
  }

  // Get movie recommendations based on mood
  static getMovieRecommendations(mood) {
    return SAMPLE_MOVIES[mood] || SAMPLE_MOVIES.drama;
  }

  // Generate simple AI response
  static generateResponse(userMessage, mood, movies) {
    const responses = {
      'happy': `Great choice! I can see you're in the mood for something fun and uplifting. Here are some perfect comedy movies that will definitely make you laugh and brighten your day!`,
      'romantic': `Perfect! There's nothing like a good romantic movie for a cozy night in. These beautiful love stories will definitely set the right mood!`,
      'action': `Excellent! You're looking for some excitement and thrills. These action-packed movies will keep you on the edge of your seat!`,
      'drama': `Wonderful! You're in the mood for something deep and meaningful. These powerful dramas will definitely move you and make you think!`
    };

    const baseResponse = responses[mood] || responses.drama;
    
    const movieList = movies.map((movie, index) => 
      `${index + 1}. **${movie.Title}** (${movie.Year}) - ${movie.Genre}\n   Director: ${movie.Director}\n   Rating: ${movie.imdbRating}/10\n   Plot: ${movie.Plot}`
    ).join('\n\n');

    return `${baseResponse}\n\n🎬 **Here are my top recommendations for you:**\n\n${movieList}\n\nEnjoy your movie night! 🍿`;
  }

  // Send a message and get movie recommendations
  static async sendMovieMessage({ userId, sessionId, message, messageId }) {
    try {
      // Find or create conversation session
      let conversation = await MovieConversation.findOne({ 
        sessionId, 
        userId,
        isActive: true 
      });

      if (!conversation) {
        // Create new session if it doesn't exist
        const newSessionId = sessionId || uuidv4();
        conversation = new MovieConversation({
          userId,
          sessionId: newSessionId,
          messages: [{
            role: 'system',
            content: 'You are CinemAI, a movie recommendation assistant.'
          }],
          currentMood: 'unknown'
        });
      }

      // Analyze user message for mood
      const detectedMood = this.analyzeUserMessage(message);
      conversation.currentMood = detectedMood;

      // Add user message to conversation
      const userMessage = {
        role: 'user',
        content: message,
        timestamp: new Date()
      };
      
      conversation.messages.push(userMessage);

      // Get movie recommendations
      const recommendations = this.getMovieRecommendations(detectedMood);

      // Generate AI response
      const aiResponse = this.generateResponse(message, detectedMood, recommendations);

      // Add AI response with movie recommendations
      const assistantMessage = {
        role: 'assistant',
        content: aiResponse,
        timestamp: new Date(),
        movieRecommendations: recommendations.map(movie => ({
          movieId: movie.imdbID,
          reason: `Perfect for ${detectedMood} mood`,
          confidence: 0.9
        }))
      };
      
      conversation.messages.push(assistantMessage);
      
      // Update conversation title if this is the first user message
      if (conversation.messages.filter(m => m.role === 'user').length === 1) {
        conversation.title = message.length > 50 ? message.substring(0, 50) + '...' : message;
      }
      
      await conversation.save();

      return {
        messageId: messageId,
        reply: aiResponse,
        sessionId: conversation.sessionId,
        timestamp: assistantMessage.timestamp,
        currentMood: conversation.currentMood,
        movieRecommendations: recommendations,
        conversation: {
          userMessage: userMessage,
          assistantMessage: assistantMessage
        }
      };

    } catch (error) {
      console.error('Simple movie bot error:', error);
      throw new Error(`Failed to process movie request: ${error.message}`);
    }
  }
}

module.exports = SimpleMovieBot;


