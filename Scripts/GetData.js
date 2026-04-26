let Films = [];

const STORAGE_KEY = "filmsData";

const saved = localStorage.getItem(STORAGE_KEY);

if (saved) {
  try {
    Films = JSON.parse(saved);
  } catch (e) {
    Films = [];
  }
} else {
  fetch("Data/films.json")
    .then(response => response.json())
    .then(data => {
      data.films.forEach(film => {
        Films.push(film);
      });
    })
    .catch(error => console.error("Error:", error));
}