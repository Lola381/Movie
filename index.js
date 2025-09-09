const express = require("express");
const bodyParser = require("body-parser");
const cors = require("cors");
const path = require("path");

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Serve frontend folder
app.use(express.static(path.join(__dirname, "frontend")));

// In-memory movies array
let movies = [
  { id: 1, title: "Inception", director: "Christopher Nolan", genre: "Sci-Fi", release_year: 2010, rating: 8.8 },
  { id: 2, title: "The Godfather", director: "Francis Ford Coppola", genre: "Crime", release_year: 1972, rating: 9.2 },
  { id: 3, title: "Interstellar", director: "Christopher Nolan", genre: "Sci-Fi", release_year: 2014, rating: 8.6 }
];

// Root route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "frontend", "index.html"));
});

// GET all movies
app.get("/movies", (req, res) => res.json(movies));

// GET single movie by id
app.get("/movies/:id", (req, res) => {
  const movie = movies.find(m => m.id == req.params.id);
  if (!movie) return res.status(404).json({ message: "Movie not found" });
  res.json(movie);
});

// POST new movie
app.post("/movies", (req, res) => {
  const { title, director, genre, release_year, rating } = req.body;
  const newMovie = { id: movies.length + 1, title, director, genre, release_year, rating };
  movies.push(newMovie);
  res.json({ message: "Movie added!", movie: newMovie });
});

// PUT update movie
app.put("/movies/:id", (req, res) => {
  const movie = movies.find(m => m.id == req.params.id);
  if (!movie) return res.status(404).json({ message: "Movie not found" });

  const { title, director, genre, release_year, rating } = req.body;
  movie.title = title || movie.title;
  movie.director = director || movie.director;
  movie.genre = genre || movie.genre;
  movie.release_year = release_year || movie.release_year;
  movie.rating = rating || movie.rating;

  res.json({ message: "Movie updated!", movie });
});

// DELETE movie
app.delete("/movies/:id", (req, res) => {
  const movieExists = movies.some(m => m.id == req.params.id);
  if (!movieExists) return res.status(404).json({ message: "Movie not found" });

  movies = movies.filter(m => m.id != req.params.id);
  res.json({ message: "Movie deleted!" });
});

// Start server
const PORT = 5000;
app.listen(PORT, () => console.log(` Server running on http://localhost:${PORT}`));
