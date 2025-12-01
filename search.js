const searchInput = document.getElementById("search-input");

searchInput.addEventListener("input", function () {
  const term = searchInput.value.toLowerCase();
  const filtered = allMovies.filter(
    (movie) =>
      movie.title.toLowerCase().includes(term) ||
      movie.genre.toLowerCase().includes(term)
  );
  renderMovies(filtered);
});
