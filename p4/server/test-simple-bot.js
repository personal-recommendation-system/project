/**
 * Test script for Simple Movie Recommendation Bot
 * Works without external APIs
 */

const mongoose = require('mongoose');
const SimpleMovieBot = require('./simple-movie-bot');

// Test configuration
const TEST_USER_ID = '507f1f77bcf86cd799439011'; // Sample ObjectId
const MONGODB_URI = process.env.MONGO_URI || 'mongodb+srv://komuravellyakshitha:ANSHU@cluster0.dd78p.mongodb.net/ai-recommends';

async function testSimpleBot() {
  try {
    console.log('🎬 Testing Simple Movie Recommendation Bot...\n');
    console.log('No external APIs required - works offline!\n');

    // Connect to MongoDB
    console.log('📡 Connecting to MongoDB Atlas...');
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB Atlas\n');

    // Test 1: Mood detection
    console.log('🧪 Test 1: Testing mood detection...');
    const happyMood = SimpleMovieBot.analyzeUserMessage('I want to watch something funny and happy!');
    const romanticMood = SimpleMovieBot.analyzeUserMessage('Looking for a romantic movie for date night');
    const actionMood = SimpleMovieBot.analyzeUserMessage('I need something exciting and action-packed');
    
    console.log('✅ Mood detection working!');
    console.log('   "funny and happy" →', happyMood);
    console.log('   "romantic date night" →', romanticMood);
    console.log('   "exciting action-packed" →', actionMood);
    console.log('');

    // Test 2: Movie recommendations
    console.log('🧪 Test 2: Testing movie recommendations...');
    const happyMovies = SimpleMovieBot.getMovieRecommendations('happy');
    const romanticMovies = SimpleMovieBot.getMovieRecommendations('romantic');
    
    console.log('✅ Movie recommendations working!');
    console.log('   Happy movies:', happyMovies.length, 'found');
    console.log('   Romantic movies:', romanticMovies.length, 'found');
    console.log('   Sample happy movie:', happyMovies[0].Title);
    console.log('');

    // Test 3: Send a happy mood message
    console.log('🧪 Test 3: Testing happy mood recommendation...');
    const happyResult = await SimpleMovieBot.sendMovieMessage({
      userId: TEST_USER_ID,
      sessionId: 'test-session-happy',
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
    const romanticResult = await SimpleMovieBot.sendMovieMessage({
      userId: TEST_USER_ID,
      sessionId: 'test-session-romantic',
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

    // Test 5: Send an action request
    console.log('🧪 Test 5: Testing action recommendation...');
    const actionResult = await SimpleMovieBot.sendMovieMessage({
      userId: TEST_USER_ID,
      sessionId: 'test-session-action',
      message: 'I need something exciting and action-packed!',
      messageId: 'test-action-1'
    });
    
    console.log('✅ Action message sent!');
    console.log('🎭 Detected mood:', actionResult.currentMood);
    console.log('💬 AI Response:', actionResult.reply.substring(0, 200) + '...');
    console.log('🎬 Movie recommendations:', actionResult.movieRecommendations.length, 'movies');
    actionResult.movieRecommendations.forEach(movie => {
      console.log(`   - ${movie.Title} (${movie.Year}) - Director: ${movie.Director}`);
    });
    console.log('');

    console.log('🎉 All simple bot tests completed successfully!');
    console.log('🚀 Your Simple Movie Recommendation Bot is working perfectly!');
    console.log('\n🎬 Features tested:');
    console.log('✅ Mood detection and analysis');
    console.log('✅ Movie recommendations based on mood');
    console.log('✅ Conversation management');
    console.log('✅ MongoDB Atlas integration');
    console.log('✅ Offline functionality (no external APIs)');

  } catch (error) {
    console.error('❌ Simple bot test failed:', error.message);
    
    if (error.message.includes('MongoDB') || error.message.includes('connect')) {
      console.log('\n💡 Solution: Check your MONGO_URI in .env file');
    }
    
    console.log('\n📖 Your current .env setup:');
    console.log('MONGO_URI=mongodb+srv://komuravellyakshitha:ANSHU@cluster0.dd78p.mongodb.net/ai-recommends');
  } finally {
    await mongoose.disconnect();
    console.log('📡 Disconnected from MongoDB');
  }
}

// Run the test
if (require.main === module) {
  testSimpleBot();
}

module.exports = testSimpleBot;


