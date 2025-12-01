function editMoviePrompt(id, currentTitle, currentYear, currentGenre) {
  const newTitle = prompt("Enter new title:", currentTitle);
  const newYearStr = prompt("Enter new year:", currentYear);
  const newGenre = prompt("Enter new genre:", currentGenre);

  if (!newTitle || !newYearStr || !newGenre) return;

  const updatedMovie = {
    title: newTitle,
    year: parseInt(newYearStr),
    genre: newGenre,
  };

  fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(updatedMovie),
  })
    .then((res) => res.json())
    .then(() => fetchMovies())
    .catch((err) => console.error("Error updating movie:", err));
}
