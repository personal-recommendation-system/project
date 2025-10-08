/**
 * Test script for Movie Recommendation Bot
 * Run this script to test the movie recommendation functionality
 */

const mongoose = require('mongoose');
const MovieRecommendationService = require('./services/chatService');

// Test configuration
const TEST_USER_ID = '507f1f77bcf86cd799439011'; // Sample ObjectId
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/movie-recommendations';

async function testMovieBot() {
  try {
    console.log('🎬 Testing Movie Recommendation Bot...\n');

    // Connect to MongoDB
    console.log('📡 Connecting to MongoDB...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Test 1: Create a new movie session
    console.log('🧪 Test 1: Creating new movie session...');
    const session = await MovieRecommendationService.createMovieSession(TEST_USER_ID);
    console.log('✅ Movie session created:', session.sessionId);
    console.log('📝 Session ID:', session.sessionId);
    console.log('🆔 Conversation ID:', session.conversationId, '\n');

    // Test 2: Send a happy mood message
    console.log('🧪 Test 2: Testing happy mood recommendation...');
    const happyResult = await MovieRecommendationService.sendMovieMessage({
      userId: TEST_USER_ID,
      sessionId: session.sessionId,
      message: 'I want to watch something happy and uplifting today!',
      messageId: 'test-happy-1'
    });
    
    console.log('✅ Happy mood message sent!');
    console.log('🎭 Detected mood:', happyResult.currentMood);
    console.log('💬 AI Response:', happyResult.reply.substring(0, 150) + '...');
    console.log('🎬 Movie recommendations:', happyResult.movieRecommendations.length, 'movies');
    happyResult.movieRecommendations.forEach(movie => {
      console.log(`   - ${movie.title} (${movie.year}) - Rating: ${movie.rating}/10`);
    });
    console.log('');

    // Test 3: Send a thriller request
    console.log('🧪 Test 3: Testing thriller recommendation...');
    const thrillerResult = await MovieRecommendationService.sendMovieMessage({
      userId: TEST_USER_ID,
      sessionId: session.sessionId,
      message: 'I need something thrilling and suspenseful to watch tonight',
      messageId: 'test-thriller-1'
    });
    
    console.log('✅ Thriller message sent!');
    console.log('🎭 Detected mood:', thrillerResult.currentMood);
    console.log('💬 AI Response:', thrillerResult.reply.substring(0, 150) + '...');
    console.log('🎬 Movie recommendations:', thrillerResult.movieRecommendations.length, 'movies');
    thrillerResult.movieRecommendations.forEach(movie => {
      console.log(`   - ${movie.title} (${movie.year}) - Genre: ${movie.genre.join(', ')}`);
    });
    console.log('');

    // Test 4: Send a romantic request
    console.log('🧪 Test 4: Testing romantic recommendation...');
    const romanticResult = await MovieRecommendationService.sendMovieMessage({
      userId: TEST_USER_ID,
      sessionId: session.sessionId,
      message: 'Looking for a romantic movie for date night',
      messageId: 'test-romantic-1'
    });
    
    console.log('✅ Romantic message sent!');
    console.log('🎭 Detected mood:', romanticResult.currentMood);
    console.log('💬 AI Response:', romanticResult.reply.substring(0, 150) + '...');
    console.log('🎬 Movie recommendations:', romanticResult.movieRecommendations.length, 'movies');
    romanticResult.movieRecommendations.forEach(movie => {
      console.log(`   - ${movie.title} (${movie.year}) - Director: ${movie.director}`);
    });
    console.log('');

    // Test 5: Get conversation history
    console.log('🧪 Test 5: Retrieving conversation history...');
    const conversation = await MovieRecommendationService.getMovieConversation(session.sessionId, TEST_USER_ID);
    console.log('✅ Conversation history retrieved!');
    console.log('📊 Total messages:', conversation.messages.length);
    console.log('📝 Conversation title:', conversation.title);
    console.log('🎭 Current mood:', conversation.currentMood);
    console.log('👤 User ID:', conversation.userId, '\n');

    // Test 6: Update user preferences
    console.log('🧪 Test 6: Updating user preferences...');
    const preferencesUpdate = await MovieRecommendationService.updateUserPreferences(
      session.sessionId, 
      TEST_USER_ID, 
      {
        favoriteGenres: ['Drama', 'Action'],
        favoriteActors: ['Leonardo DiCaprio', 'Tom Hanks'],
        favoriteDirectors: ['Christopher Nolan', 'Martin Scorsese'],
        preferredMood: ['thrilling', 'thought-provoking']
      }
    );
    console.log('✅ User preferences updated!');
    console.log('📝 Result:', preferencesUpdate.message, '\n');

    // Test 7: Get user movie sessions
    console.log('🧪 Test 7: Getting user movie sessions...');
    const userSessions = await MovieRecommendationService.getUserMovieSessions(TEST_USER_ID);
    console.log('✅ User sessions retrieved!');
    console.log('📋 Total sessions:', userSessions.length);
    console.log('📝 Session titles:', userSessions.map(s => s.title), '\n');

    // Test 8: Clear conversation history
    console.log('🧪 Test 8: Clearing conversation history...');
    const clearResult = await MovieRecommendationService.clearMovieHistory(session.sessionId, TEST_USER_ID);
    console.log('✅ Conversation history cleared!');
    console.log('📝 Result:', clearResult.message, '\n');

    // Test 9: Delete movie session
    console.log('🧪 Test 9: Deleting movie session...');
    const deleteResult = await MovieRecommendationService.deleteMovieSession(session.sessionId, TEST_USER_ID);
    console.log('✅ Movie session deleted!');
    console.log('📝 Result:', deleteResult.message, '\n');

    console.log('🎉 All movie bot tests completed successfully!');
    console.log('🚀 Your Movie Recommendation Bot is working perfectly!');
    console.log('\n🎬 Features tested:');
    console.log('✅ Mood detection and analysis');
    console.log('✅ Movie recommendations based on mood');
    console.log('✅ Conversation management');
    console.log('✅ User preference tracking');
    console.log('✅ Session management');
    console.log('✅ AI-powered responses');

  } catch (error) {
    console.error('❌ Movie bot test failed:', error.message);
    
    if (error.message.includes('API quota exceeded')) {
      console.log('\n💡 Solution: Check your OpenAI account billing and credits');
    } else if (error.message.includes('Invalid OpenAI API key')) {
      console.log('\n💡 Solution: Verify your OPENAI_API_KEY in .env file');
    } else if (error.message.includes('MongoDB')) {
      console.log('\n💡 Solution: Make sure MongoDB is running');
      console.log('   Windows: net start MongoDB');
      console.log('   macOS: brew services start mongodb-community');
      console.log('   Linux: sudo systemctl start mongod');
    } else if (error.message.includes('connect')) {
      console.log('\n💡 Solution: Check your MONGODB_URI in .env file');
    } else if (error.message.includes('Movie')) {
      console.log('\n💡 Solution: Run "node seedMovies.js" to populate the database');
    }
    
    console.log('\n📖 For detailed setup instructions, see the documentation');
  } finally {
    await mongoose.disconnect();
    console.log('📡 Disconnected from MongoDB');
  }
}

// Run the test
if (require.main === module) {
  testMovieBot();
}

module.exports = testMovieBot;


