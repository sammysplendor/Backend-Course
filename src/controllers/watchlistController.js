import { prisma } from "../config/db.js";

export const addToWatchlist = async (req, res) => {
  const { movieId, status, rating, notes } = req.body;
  const userId = req.user.id;

  // Verify movie exists
  const movieExists = await prisma.movie.findUnique({
    where: { id: movieId },
  });

  if (!movieExists) {
    return res.status(404).json({ error: "Movie not found" });
  }

  // Check if already added to watchlist
  const movieExistingInWatchlist = await prisma.watchlistItem.findUnique({
    where: {
      userId_movieId: {
        userId: userId,
        movieId: movieId,
      },
    },
  });

  if (movieExistingInWatchlist) {
    return res.status(400).json({ error: "Movie already in the watchlist" });
  }

  //   Add movie to watchlist
  const watchlistItem = await prisma.watchlistItem.create({
    data: {
      userId,
      movieId,
      status: status || "PLANNED",
      rating,
      notes,
    },
  });

  // Return success when movie is successfully added
  res.status(201).json({
    status: "Success",
    data: {
      watchlistItem,
    },
  });
};

export const removeFromWatchlist = async (req, res) => {
  // Find the watchlist item
  const watchlistItem = await prisma.watchlistItem.findUnique({
    where: { id: req.params.id },
  });

  if (!watchlistItem) {
    return res.status(404).json({ error: "Watchlist item not found" });
  }

  // Ensure only user can delete
  if (watchlistItem.userId !== req.user.id) {
    return res
      .status(403)
      .json({ error: "Not allowed to update this watchlist item" });
  }

  await prisma.watchlistItem.delete({
    where: { id: req.params.id },
  });

  res.status(200).json({
    status: "Success",
    message: "Movie removed from watchlist",
  });
};
