const API_KEY = "8644d2e0";

async function searchMovie() {
    const query = document.getElementById("searchInput").value;

    if (!query) {
        alert("Please enter a movie name!");
        return;
    }

    const url = `https://www.omdbapi.com/?s=${query}&apikey=${API_KEY}`;
    // http://www.omdbapi.com/?i=tt3896198&apikey=8644d2e0

    try {
        const response = await fetch(url);
        const data = await response.json();

        displayMovies(data.Search);
    } catch (error) {
        console.log("Error:", error);
    }
}

function displayMovies(movies) {
    const moviesDiv = document.getElementById("movies");
    moviesDiv.innerHTML = "";

    movies.forEach(movie => {
        const movieEl = document.createElement("div");
        movieEl.classList.add("movie");

        movieEl.innerHTML = `
            <img src="${movie.Poster}" alt="${movie.Title}">
            <h3>${movie.Title}</h3>
            <p>${movie.Year}</p>
        `;

        moviesDiv.appendChild(movieEl);
    });
}