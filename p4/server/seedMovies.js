/**
 * Movie Database Seeder
 * Populates the database with sample movies for recommendations
 */

const mongoose = require('mongoose');
const Movie = require('./models/Movie');

const sampleMovies = [
  {
    title: "The Shawshank Redemption",
    year: 1994,
    genre: ["Drama"],
    director: "Frank Darabont",
    cast: ["Tim Robbins", "Morgan Freeman", "Bob Gunton"],
    plot: "Two imprisoned men bond over a number of years, finding solace and eventual redemption through acts of common decency.",
    rating: 9.3,
    imdbRating: 9.3,
    runtime: 142,
    language: ["English"],
    country: ["USA"],
    mood: ["inspiring", "thought-provoking", "dramatic"],
    keywords: ["prison", "friendship", "redemption", "hope"],
    streamingPlatforms: [
      { platform: "Netflix", available: true },
      { platform: "Amazon Prime", available: true }
    ]
  },
  {
    title: "The Godfather",
    year: 1972,
    genre: ["Crime", "Drama"],
    director: "Francis Ford Coppola",
    cast: ["Marlon Brando", "Al Pacino", "James Caan"],
    plot: "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
    rating: 9.2,
    imdbRating: 9.2,
    runtime: 175,
    language: ["English"],
    country: ["USA"],
    mood: ["dramatic", "thrilling", "thought-provoking"],
    keywords: ["mafia", "family", "power", "crime"],
    streamingPlatforms: [
      { platform: "Paramount+", available: true },
      { platform: "Amazon Prime", available: true }
    ]
  },
  {
    title: "The Dark Knight",
    year: 2008,
    genre: ["Action", "Crime", "Drama"],
    director: "Christopher Nolan",
    cast: ["Christian Bale", "Heath Ledger", "Aaron Eckhart"],
    plot: "When the menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman must accept one of the greatest psychological and physical tests of his ability to fight injustice.",
    rating: 9.0,
    imdbRating: 9.0,
    runtime: 152,
    language: ["English"],
    country: ["USA"],
    mood: ["thrilling", "action-packed", "dramatic"],
    keywords: ["batman", "joker", "superhero", "chaos"],
    streamingPlatforms: [
      { platform: "HBO Max", available: true },
      { platform: "Netflix", available: false }
    ]
  },
  {
    title: "Pulp Fiction",
    year: 1994,
    genre: ["Crime", "Drama"],
    director: "Quentin Tarantino",
    cast: ["John Travolta", "Uma Thurman", "Samuel L. Jackson"],
    plot: "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
    rating: 8.9,
    imdbRating: 8.9,
    runtime: 154,
    language: ["English"],
    country: ["USA"],
    mood: ["thrilling", "funny", "dramatic"],
    keywords: ["crime", "violence", "redemption", "non-linear"],
    streamingPlatforms: [
      { platform: "Netflix", available: true },
      { platform: "Amazon Prime", available: true }
    ]
  },
  {
    title: "Forrest Gump",
    year: 1994,
    genre: ["Drama", "Romance"],
    director: "Robert Zemeckis",
    cast: ["Tom Hanks", "Robin Wright", "Gary Sinise"],
    plot: "The presidencies of Kennedy and Johnson, the Vietnam War, the Watergate scandal and other historical events unfold from the perspective of an Alabama man with an IQ of 75.",
    rating: 8.8,
    imdbRating: 8.8,
    runtime: 142,
    language: ["English"],
    country: ["USA"],
    mood: ["inspiring", "romantic", "dramatic"],
    keywords: ["history", "love", "innocence", "american dream"],
    streamingPlatforms: [
      { platform: "Netflix", available: true },
      { platform: "Amazon Prime", available: true }
    ]
  },
  {
    title: "Inception",
    year: 2010,
    genre: ["Action", "Sci-Fi", "Thriller"],
    director: "Christopher Nolan",
    cast: ["Leonardo DiCaprio", "Marion Cotillard", "Tom Hardy"],
    plot: "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.",
    rating: 8.8,
    imdbRating: 8.8,
    runtime: 148,
    language: ["English"],
    country: ["USA"],
    mood: ["thought-provoking", "thrilling", "mysterious"],
    keywords: ["dreams", "reality", "subconscious", "heist"],
    streamingPlatforms: [
      { platform: "HBO Max", available: true },
      { platform: "Amazon Prime", available: true }
    ]
  },
  {
    title: "The Matrix",
    year: 1999,
    genre: ["Action", "Sci-Fi"],
    director: "Lana Wachowski",
    cast: ["Keanu Reeves", "Laurence Fishburne", "Carrie-Anne Moss"],
    plot: "A computer hacker learns from mysterious rebels about the true nature of his reality and his role in the war against its controllers.",
    rating: 8.7,
    imdbRating: 8.7,
    runtime: 136,
    language: ["English"],
    country: ["USA"],
    mood: ["thought-provoking", "action-packed", "thrilling"],
    keywords: ["reality", "simulation", "freedom", "technology"],
    streamingPlatforms: [
      { platform: "HBO Max", available: true },
      { platform: "Netflix", available: true }
    ]
  },
  {
    title: "Goodfellas",
    year: 1990,
    genre: ["Biography", "Crime", "Drama"],
    director: "Martin Scorsese",
    cast: ["Robert De Niro", "Ray Liotta", "Joe Pesci"],
    plot: "The story of Henry Hill and his life in the mob, covering his relationship with his wife Karen Hill and his mob partners Jimmy Conway and Tommy DeVito.",
    rating: 8.7,
    imdbRating: 8.7,
    runtime: 146,
    language: ["English"],
    country: ["USA"],
    mood: ["thrilling", "dramatic", "action-packed"],
    keywords: ["mafia", "crime", "loyalty", "betrayal"],
    streamingPlatforms: [
      { platform: "HBO Max", available: true },
      { platform: "Amazon Prime", available: true }
    ]
  },
  {
    title: "The Lord of the Rings: The Fellowship of the Ring",
    year: 2001,
    genre: ["Adventure", "Drama", "Fantasy"],
    director: "Peter Jackson",
    cast: ["Elijah Wood", "Ian McKellen", "Orlando Bloom"],
    plot: "A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.",
    rating: 8.8,
    imdbRating: 8.8,
    runtime: 178,
    language: ["English"],
    country: ["New Zealand", "USA"],
    mood: ["inspiring", "exciting", "dramatic"],
    keywords: ["fantasy", "adventure", "friendship", "heroism"],
    streamingPlatforms: [
      { platform: "HBO Max", available: true },
      { platform: "Amazon Prime", available: true }
    ]
  },
  {
    title: "Fight Club",
    year: 1999,
    genre: ["Drama"],
    director: "David Fincher",
    cast: ["Brad Pitt", "Edward Norton", "Helena Bonham Carter"],
    plot: "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.",
    rating: 8.8,
    imdbRating: 8.8,
    runtime: 139,
    language: ["English"],
    country: ["USA"],
    mood: ["thought-provoking", "thrilling", "dramatic"],
    keywords: ["rebellion", "consumerism", "identity", "violence"],
    streamingPlatforms: [
      { platform: "HBO Max", available: true },
      { platform: "Amazon Prime", available: true }
    ]
  },
  {
    title: "The Lion King",
    year: 1994,
    genre: ["Animation", "Adventure", "Drama"],
    director: "Roger Allers",
    cast: ["Matthew Broderick", "Jeremy Irons", "James Earl Jones"],
    plot: "Lion prince Simba and his father are targeted by his uncle Scar who wants to ascend the throne himself.",
    rating: 8.5,
    imdbRating: 8.5,
    runtime: 88,
    language: ["English"],
    country: ["USA"],
    mood: ["inspiring", "dramatic", "happy"],
    keywords: ["family", "responsibility", "coming of age", "music"],
    streamingPlatforms: [
      { platform: "Disney+", available: true },
      { platform: "Netflix", available: false }
    ]
  },
  {
    title: "Interstellar",
    year: 2014,
    genre: ["Adventure", "Drama", "Sci-Fi"],
    director: "Christopher Nolan",
    cast: ["Matthew McConaughey", "Anne Hathaway", "Jessica Chastain"],
    plot: "A team of explorers travel through a wormhole in space in an attempt to ensure humanity's survival.",
    rating: 8.6,
    imdbRating: 8.6,
    runtime: 169,
    language: ["English"],
    country: ["USA"],
    mood: ["thought-provoking", "inspiring", "dramatic"],
    keywords: ["space", "time", "love", "survival"],
    streamingPlatforms: [
      { platform: "HBO Max", available: true },
      { platform: "Amazon Prime", available: true }
    ]
  },
  {
    title: "The Avengers",
    year: 2012,
    genre: ["Action", "Adventure", "Sci-Fi"],
    director: "Joss Whedon",
    cast: ["Robert Downey Jr.", "Chris Evans", "Scarlett Johansson"],
    plot: "Earth's mightiest heroes must come together and learn to fight as a team if they are going to stop the mischievous Loki and his alien army from enslaving humanity.",
    rating: 8.0,
    imdbRating: 8.0,
    runtime: 143,
    language: ["English"],
    country: ["USA"],
    mood: ["exciting", "action-packed", "funny"],
    keywords: ["superheroes", "teamwork", "action", "marvel"],
    streamingPlatforms: [
      { platform: "Disney+", available: true },
      { platform: "Amazon Prime", available: true }
    ]
  },
  {
    title: "Casablanca",
    year: 1942,
    genre: ["Drama", "Romance", "War"],
    director: "Michael Curtiz",
    cast: ["Humphrey Bogart", "Ingrid Bergman", "Paul Henreid"],
    plot: "A cynical expatriate American cafe owner struggles to decide whether to help his former lover and her fugitive husband escape the Nazis in French Morocco.",
    rating: 8.5,
    imdbRating: 8.5,
    runtime: 102,
    language: ["English"],
    country: ["USA"],
    mood: ["romantic", "dramatic", "thought-provoking"],
    keywords: ["war", "love", "sacrifice", "classic"],
    streamingPlatforms: [
      { platform: "HBO Max", available: true },
      { platform: "Amazon Prime", available: true }
    ]
  },
  {
    title: "Spirited Away",
    year: 2001,
    genre: ["Animation", "Adventure", "Family"],
    director: "Hayao Miyazaki",
    cast: ["Daveigh Chase", "Suzanne Pleshette", "Miyu Irino"],
    plot: "During her family's move to the suburbs, a sullen 10-year-old girl wanders into a world ruled by gods, witches, and spirits, and where humans are changed into beasts.",
    rating: 8.6,
    imdbRating: 8.6,
    runtime: 125,
    language: ["Japanese"],
    country: ["Japan"],
    mood: ["inspiring", "mysterious", "thought-provoking"],
    keywords: ["fantasy", "coming of age", "magic", "spirits"],
    streamingPlatforms: [
      { platform: "HBO Max", available: true },
      { platform: "Netflix", available: true }
    ]
  }
];

async function seedMovies() {
  try {
    console.log('🎬 Starting movie database seeding...');
    
    // Connect to MongoDB
    const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/movie-recommendations';
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB');

    // Clear existing movies
    await Movie.deleteMany({});
    console.log('🗑️ Cleared existing movies');

    // Insert sample movies
    const insertedMovies = await Movie.insertMany(sampleMovies);
    console.log(`✅ Inserted ${insertedMovies.length} movies`);

    console.log('🎉 Movie database seeding completed successfully!');
    console.log('\n📊 Sample movies added:');
    insertedMovies.forEach(movie => {
      console.log(`- ${movie.title} (${movie.year}) - ${movie.genre.join(', ')}`);
    });

  } catch (error) {
    console.error('❌ Error seeding movies:', error.message);
  } finally {
    await mongoose.disconnect();
    console.log('📡 Disconnected from MongoDB');
  }
}

// Run the seeder
if (require.main === module) {
  seedMovies();
}

module.exports = seedMovies;


