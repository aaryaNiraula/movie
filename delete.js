function deleteMovie(id) {
  fetch(`${API_URL}/${id}`, { method: "DELETE" })
    .then(() => fetchMovies())
    .catch((err) => console.error("Error deleting movie:", err));
}
