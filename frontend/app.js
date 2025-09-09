const moviesDiv = document.getElementById("movies");
const form = document.getElementById("addMovieForm");

async function fetchMovies() {
  const res = await fetch("/movies");
  const movies = await res.json();

  moviesDiv.innerHTML = movies.map(m => `
    <div class="p-4 border rounded flex justify-between items-center">
      <div>
        <h2 class="font-semibold">${m.title}</h2>
        <p> ${m.director} |  ${m.genre} |  ${m.release_year} |  ${m.rating}</p>
      </div>
      <div class="space-x-2">
        <button onclick="deleteMovie(${m.id})" class="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600">Delete</button>
        <button onclick="updateMoviePrompt(${m.id})" class="bg-yellow-500 text-white px-2 py-1 rounded hover:bg-yellow-600">Update</button>
      </div>
    </div>
  `).join("");
}

// Add movie
form.addEventListener("submit", async e => {
  e.preventDefault();
  const movie = {
    title: document.getElementById("title").value,
    director: document.getElementById("director").value,
    genre: document.getElementById("genre").value,
    release_year: Number(document.getElementById("release_year").value),
    rating: Number(document.getElementById("rating").value)
  };

  await fetch("/movies", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(movie)
  });

  form.reset();
  fetchMovies();
});

// Delete movie
async function deleteMovie(id) {
  await fetch(`/movies/${id}`, { method: "DELETE" });
  fetchMovies();
}

// Update movie (prompt)
async function updateMoviePrompt(id) {
  const movie = await (await fetch(`/movies/${id}`)).json();
  const title = prompt("Title", movie.title);
  const director = prompt("Director", movie.director);
  const genre = prompt("Genre", movie.genre);
  const release_year = prompt("Release Year", movie.release_year);
  const rating = prompt("Rating", movie.rating);

  await fetch(`/movies/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ title, director, genre, release_year: Number(release_year), rating: Number(rating) })
  });

  fetchMovies();
}

// Initial load
fetchMovies();
