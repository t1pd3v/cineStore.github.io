const apiKey = "6569e3e4";

const peliculas = {
  superheroes: ["The Dark Knight", "Iron Man", "Spider-Man", "Avengers: Endgame", "Joker"],
  cienciaficcion: ["Inception", "Interstellar", "The Matrix", "Dune", "Blade Runner 2049"],
  drama: ["The Shawshank Redemption", "Forrest Gump", "Fight Club", "The Green Mile"],
  comedia: ["The Mask", "Deadpool", "Superbad", "The Truman Show", "Ghostbusters"],
  terror: ["It", "The Conjuring", "Hereditary", "A Quiet Place", "Get Out"]
};

async function cargarPeliculasPorGenero(genero, contenedorId) {
  const contenedor = document.getElementById(contenedorId);
  contenedor.innerHTML = "";

  for (const titulo of peliculas[genero]) {
    try {
      const res = await fetch(`https://www.omdbapi.com/?t=${encodeURIComponent(titulo)}&apikey=${apiKey}`);
      const data = await res.json();
      if (data.Response === "True") {
        const precio = (Math.random() * (25 - 8) + 8).toFixed(2);
        const meta = data.Metascore !== "N/A" ? data.Metascore : "Sin calificación";
        const metaLink = `https://www.metacritic.com/search/${encodeURIComponent(data.Title)}/results/`;

        const div = document.createElement("div");
        div.classList.add("movie");
        div.innerHTML = `
          <img src="${data.Poster}" alt="${data.Title}">
          <h3>${data.Title}</h3>
          <p>${data.Year} - ${data.Genre}</p>
          <p class="price">$${precio} USD</p>
          <p>🎯 <strong>Metacritic:</strong> ${meta} 
             - <a href="${metaLink}" target="_blank" class="meta-link">Ver en Metacritic</a>
          </p>
          <button>🛒 Agregar</button>
        `;
        contenedor.appendChild(div);
      }
    } catch (error) {
      console.error("Error cargando", titulo, error);
    }
  }
}
