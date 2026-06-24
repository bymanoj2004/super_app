export const fallbackWeather = {
  name: "Bengaluru",
  main: { temp: 26, humidity: 61, pressure: 1012 },
  wind: { speed: 4.2 },
  weather: [{ main: "Clouds", description: "partly cloudy", icon: "03d" }]
};

export const fallbackNews = [
  {
    title: "Designing useful dashboards starts with fewer, better widgets",
    description: "Teams are prioritizing focused dashboards that combine context, action, and concise summaries.",
    source: { name: "Product Daily" },
    urlToImage: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Streaming platforms lean further into personalized recommendation rows",
    description: "Entertainment products continue to organize discovery around genres, moods, and user history.",
    source: { name: "Media Wire" },
    urlToImage: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?auto=format&fit=crop&w=900&q=80"
  },
  {
    title: "Micro productivity tools find a home inside everyday apps",
    description: "Timers and note surfaces are becoming expected dashboard companions for daily planning.",
    source: { name: "Work Tech" },
    urlToImage: "https://images.unsplash.com/photo-1484480974693-6ca0a78fb36b?auto=format&fit=crop&w=900&q=80"
  }
];

export const fallbackMovies = {
  Action: [
    { imdbID: "tt0468569", Title: "The Dark Knight", Year: "2008", Poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0Ml5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg" },
    { imdbID: "tt2911666", Title: "John Wick", Year: "2014", Poster: "https://m.media-amazon.com/images/M/MV5BMTU2OTcyOTE1NV5BMl5BanBnXkFtZTgwMjY5ODg3MjE@._V1_SX300.jpg" }
  ],
  Comedy: [
    { imdbID: "tt0107048", Title: "Groundhog Day", Year: "1993", Poster: "https://m.media-amazon.com/images/M/MV5BZWIxMjg5ZjUtYTAzNy00M2MwLWJlNmYtYzk5Nzg5YjgxYzQwXkEyXkFqcGc@._V1_SX300.jpg" },
    { imdbID: "tt0118715", Title: "The Big Lebowski", Year: "1998", Poster: "https://m.media-amazon.com/images/M/MV5BZjQwN2E5YzktZTI0NC00YzI1LWEyZjctZjU2ZTVmZTU2NGI3XkEyXkFqcGc@._V1_SX300.jpg" }
  ],
  Drama: [
    { imdbID: "tt0111161", Title: "The Shawshank Redemption", Year: "1994", Poster: "https://m.media-amazon.com/images/M/MV5BNDE3ODcxYzMtY2YzZC00NmNlLWJiNDMtZDViZWM2MzIxZDYwXkEyXkFqcGc@._V1_SX300.jpg" },
    { imdbID: "tt0167260", Title: "The Return of the King", Year: "2003", Poster: "https://m.media-amazon.com/images/M/MV5BNzA5ZDNmZDUtNTdiMy00NzI0LWEwMTgtMTJjM2FiNzVjOGZkXkEyXkFqcGc@._V1_SX300.jpg" }
  ]
};

export const fallbackMovieDetails = {
  Rating: "PG-13",
  Runtime: "2h",
  Genre: "Drama",
  Plot: "A featured recommendation selected for your entertainment dashboard.",
  Actors: "Featured cast"
};
