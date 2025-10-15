/**
 * Midterm API Project - COMP229
 *
 * Challenge: Implement the API logic for managing a collection of video games!
 *
 * Here's the setup:
 * A server is already running on port 3000 with an array of game objects.
 * Your mission is to implement the missing logic for each of the endpoints below.
 *
 * Endpoints:
 * 1. GET /api/games       - Retrieve the full list of games.
 * 2. GET /api/games/filter?genre=[genre name] - Retrieve games by genre match.
 * 3. GET /api/games/:id   - Retrieve a game by its index.
 * 4. POST /api/games      - Add a new game to the library.
 * 5. PUT /api/games/:id   - Update a game by its index.
 * 6. DELETE /api/games/:id - Remove a game from the library by its index.
 *
 * Submission Requirements:
 * 1. Screenshots: Provide one per endpoint, showing request details + successful response.
 * 2. Code: Zip project or share GitHub link. Include personalized games.
 */

const express = require("express");
const path = require("path");
const app = express();
app.use(express.json());

// Serve static files (if any)
app.use(express.static(path.join(__dirname, "public")));

// ==================== Game Data ==================== //
let games = [
  {
    title: "The Legend of Zelda: Breath of the Wild",
    genre: "Adventure",
    platform: "Nintendo Switch",
    year: 2017,
    developer: "Nintendo",
  },
  {
    title: "God of War",
    genre: "Action",
    platform: "PlayStation 4",
    year: 2018,
    developer: "Santa Monica Studio",
  },
  {
    title: "Hollow Knight",
    genre: "Metroidvania",
    platform: "PC",
    year: 2017,
    developer: "Team Cherry",
  },
  {
    title: "Forza Horizon 5",
    genre: "Racing",
    platform: "Xbox Series X|S",
    year: 2021,
    developer: "Playground Games",
  },
  {
    title: "Stardew Valley",
    genre: "Simulation",
    platform: "Nintendo Switch",
    year: 2016,
    developer: "ConcernedApe",
  },
];

// ✅ Personalized games for Student ID ending in 3
games.push(
  {
    title: "The Witcher",
    genre: "RPG",
    platform: "PC",
    year: 2007,
    developer: "CD Projekt Red",
  },
  {
    title: "Uncharted 2: Among Thieves",
    genre: "Action-Adventure",
    platform: "PlayStation 3",
    year: 2009,
    developer: "Naughty Dog",
  }
);

// =================================================== //
const PORT = 3001;

// Root route (optional)
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "/index.html"));
});

// ==================== API Endpoints ==================== //

// 1️⃣ GET /api/games — Retrieve all games
app.get("/api/games", (req, res) => {
  res.status(200).json({
    count: games.length,
    data: games,
  });
});

// 2️⃣ GET /api/games/filter?genre=[genre name] — Filter by genre
app.get("/api/games/filter", (req, res) => {
  const genre = req.query.genre;

  if (!genre) {
    return res.status(400).json({ error: "Please provide a genre to filter." });
  }

  const filtered = games.filter(
    (g) => g.genre.toLowerCase() === genre.toLowerCase()
  );

  if (filtered.length === 0) {
    return res.status(404).json({ message: "No games found for this genre." });
  }

  res.status(200).json({
    count: filtered.length,
    data: filtered,
  });
});

// 3️⃣ GET /api/games/:id — Retrieve a game by index
app.get("/api/games/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id) || id < 0 || id >= games.length) {
    return res.status(404).json({ error: "Game not found." });
  }

  res.status(200).json(games[id]);
});

// 4️⃣ POST /api/games — Add a new game
app.post("/api/games", (req, res) => {
  const newGame = req.body;

  if (
    !newGame.title ||
    !newGame.genre ||
    !newGame.platform ||
    !newGame.year ||
    !newGame.developer
  ) {
    return res.status(400).json({ error: "Missing required game fields." });
  }

  games.push(newGame);

  res.status(201).json({
    message: "Game added successfully.",
    newGame,
    totalGames: games.length,
  });
});

// 5️⃣ PUT /api/games/:id — Update a game by index
app.put("/api/games/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id) || id < 0 || id >= games.length) {
    return res.status(404).json({ error: "Game not found." });
  }

  const updates = req.body;
  games[id] = { ...games[id], ...updates };

  res.status(200).json({
    message: "Game updated successfully.",
    updatedGame: games[id],
  });
});

// 6️⃣ DELETE /api/games/:id — Remove a game
app.delete("/api/games/:id", (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id) || id < 0 || id >= games.length) {
    return res.status(404).json({ error: "Game not found." });
  }

  const removedGame = games.splice(id, 1);

  res.status(200).json({
    message: "Game removed successfully.",
    removedGame,
  });
});

// =================================================== //

app.listen(PORT, () => {
  console.log(`✅ Server is running on http://localhost:${PORT}`);
});
