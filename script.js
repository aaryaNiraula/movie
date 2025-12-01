const API_URL = "http://localhost:3000/movies";
const movieListDiv = document.getElementById("movie-list");
let allMovies = [];

// Render movies
function renderMovies(moviesToDisplay) {
  movieListDiv.innerHTML = "";
  if (moviesToDisplay.length === 0) {
    movieListDiv.innerHTML = "<p>No movies found.</p>";
    return;
  }

  moviesToDisplay.forEach((movie) => {
    const movieElement = document.createElement("div");
    movieElement.classList.add("movie-item");

    const titleP = document.createElement("p");
    titleP.innerHTML = `<strong>${movie.title}</strong> (${movie.year}) - ${movie.genre}`;

    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";
    editBtn.addEventListener("click", () =>
      editMoviePrompt(movie.id, movie.title, movie.year, movie.genre)
    );

    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.addEventListener("click", () => deleteMovie(movie.id));

    movieElement.appendChild(titleP);
    movieElement.appendChild(editBtn);
    movieElement.appendChild(deleteBtn);

    movieListDiv.appendChild(movieElement);
  });
}

// Fetch movies (GET)
function fetchMovies() {
  fetch(API_URL)
    .then((res) => res.json())
    .then((movies) => {
      allMovies = movies;
      renderMovies(allMovies);
    })
    .catch((err) => console.error("Error fetching movies:", err));
}

// Initial load
fetchMovies();
