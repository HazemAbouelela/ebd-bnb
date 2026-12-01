import { connectDB } from "./db.js";
import dns from "node:dns/promises";
dns.setServers(["8.8.8.8", "1.1.1.1"]);
import listingRoutes from "./routes/listingRoutes.js";
import express from "express";
import {
  getAllListings,
  getListingById,
  addListing,
  updateListing,
  removeListing,
} from "./models/Listing.js";
import {
  handleGetAll,
  handleGetOne,
  handleCreate,
  handleUpdate,
  handleDelete,
} from "./controllers/listingController.js";
const app = express();
const PORT = 3000;

// ========== MIDDLEWARE ==========
app.use((req, res, next) => {
  console.log(req.method, req.url);
  next();
});

app.use(express.json());

// ========== MODEL ========== 
// moved to models/listings.js
// ========== CONTROLLERS ==========
// moved to controllers/listingcontrolls
// ========== ROUTES ==========
app.get("/", (req, res) => {
  res.send("Welcome to ebd bn'b");
});
app.use("/api/listings", listingRoutes);
// ========== START ==========
connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
});