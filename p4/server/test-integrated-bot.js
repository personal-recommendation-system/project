/**
 * Test script for Integrated Movie Recommendation Bot
 * Uses OMDB API and Gemini AI with your existing setup
 */

const mongoose = require('mongoose');
const MovieRecommendationService = require('./services/chatService');

// Test configuration
const TEST_USER_ID = '507f1f77bcf86cd799439011'; // Sample ObjectId
const MONGODB_URI = process.env.MONGO_URI || 'mongodb+srv://komuravellyakshitha:ANSHU@cluster0.dd78p.mongodb.net/ai-recommends';

async function testIntegratedBot() {
  try {
    console.log('🎬 Testing Integrated Movie Recommendation Bot...\n');
    console.log('Using your existing OMDB + Gemini setup!\n');

    // Connect to MongoDB
    console.log('📡 Connecting to MongoDB Atlas...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB Atlas\n');

    // Test 1: Create a new movie session
    console.log('🧪 Test 1: Creating new movie session...');
    const session = await MovieRecommendationService.createMovieSession(TEST_USER_ID);
    console.log('✅ Movie session created:', session.sessionId);
    console.log('📝 Session ID:', session.sessionId);
    console.log('🆔 Conversation ID:', session.conversationId, '\n');

    // Test 2: Test OMDB search directly
    console.log('🧪 Test 2: Testing OMDB API search...');
    const omdbResults = await MovieRecommendationService.searchMoviesOMDB('comedy');
    console.log('✅ OMDB search successful!');
    console.log('🎬 Found movies:', omdbResults.length);
    if (omdbResults.length > 0) {
      console.log('📝 Sample movie:', omdbResults[0].Title, '(' + omdbResults[0].Year + ')');
    }
    console.log('');

    // Test 3: Send a happy mood message
    console.log('🧪 Test 3: Testing happy mood recommendation...');
    const happyResult = await MovieRecommendationService.sendMovieMessage({
      userId: TEST_USER_ID,
      sessionId: session.sessionId,
      message: 'I want to watch something funny and happy today!',
      messageId: 'test-happy-1'
    });
    
    console.log('✅ Happy mood message sent!');
    console.log('🎭 Detected mood:', happyResult.currentMood);
    console.log('💬 AI Response:', happyResult.reply.substring(0, 200) + '...');
    console.log('🎬 Movie recommendations:', happyResult.movieRecommendations.length, 'movies');
    happyResult.movieRecommendations.forEach(movie => {
      console.log(`   - ${movie.Title} (${movie.Year}) - Rating: ${movie.imdbRating}/10`);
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
    console.log('💬 AI Response:', romanticResult.reply.substring(0, 200) + '...');
    console.log('🎬 Movie recommendations:', romanticResult.movieRecommendations.length, 'movies');
    romanticResult.movieRecommendations.forEach(movie => {
      console.log(`   - ${movie.Title} (${movie.Year}) - Genre: ${movie.Genre}`);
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

    // Test 6: Cleanup
    console.log('🧹 Test 6: Cleaning up test data...');
    await MovieRecommendationService.deleteMovieSession(session.sessionId, TEST_USER_ID);
    console.log('✅ Test data cleaned up!\n');

    console.log('🎉 All integrated bot tests completed successfully!');
    console.log('🚀 Your Movie Recommendation Bot is working with OMDB + Gemini!');
    console.log('\n🎬 Features tested:');
    console.log('✅ OMDB API integration');
    console.log('✅ Gemini AI recommendations');
    console.log('✅ Mood detection and analysis');
    console.log('✅ Movie recommendations based on mood');
    console.log('✅ Conversation management');
    console.log('✅ MongoDB Atlas integration');

  } catch (error) {
    console.error('❌ Integrated bot test failed:', error.message);
    
    if (error.message.includes('API key')) {
      console.log('\n💡 Solution: Check your GEMINI_API_KEY and OMDB_API_KEY in .env file');
    } else if (error.message.includes('MongoDB') || error.message.includes('connect')) {
      console.log('\n💡 Solution: Check your MONGO_URI in .env file');
    } else if (error.message.includes('OMDB')) {
      console.log('\n💡 Solution: Check your OMDB_API_KEY is valid');
    } else if (error.message.includes('Gemini')) {
      console.log('\n💡 Solution: Check your GEMINI_API_KEY is valid');
    }
    
    console.log('\n📖 Your current .env setup:');
    console.log('MONGO_URI=mongodb+srv://komuravellyakshitha:ANSHU@cluster0.dd78p.mongodb.net/ai-recommends');
    console.log('OMDB_API_KEY=ff7fb362');
    console.log('GEMINI_API_KEY=AIzaSyAvyNYvazbF0w6XU_jWcezZ_BAAo1uEe7Q');
  } finally {
    await mongoose.disconnect();
    console.log('📡 Disconnected from MongoDB');
  }
}

// Run the test
if (require.main === module) {
  testIntegratedBot();
}

module.exports = testIntegratedBot;


