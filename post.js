const form = document.getElementById("add-movie-form");

form.addEventListener("submit", function (e) {
  e.preventDefault();
  const newMovie = {
    title: document.getElementById("title").value,
    genre: document.getElementById("genre").value,
    year: parseInt(document.getElementById("year").value),
  };

  fetch(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(newMovie),
  })
    .then((res) => res.json())
    .then(() => {
      form.reset();
      fetchMovies(); // Refresh list after adding
    })
    .catch((err) => console.error("Error adding movie:", err));
});
