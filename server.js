require("dotenv").config();

const express = require("express");
const cors = require("cors");
const multer = require("multer");
const { BlobServiceClient } = require("@azure/storage-blob");
const { CosmosClient } = require("@azure/cosmos");
const { v4: uuidv4 } = require("uuid");

const app = express();
const upload = multer({ storage: multer.memoryStorage() });

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

// Cosmos DB setup
const cosmosClient = new CosmosClient({
  endpoint: process.env.COSMOS_ENDPOINT,
  key: process.env.COSMOS_KEY,
});

const database = cosmosClient.database(process.env.COSMOS_DATABASE);
const container = database.container(process.env.COSMOS_CONTAINER);

// Blob Storage setup
const blobServiceClient = BlobServiceClient.fromConnectionString(
  process.env.AZURE_STORAGE_CONNECTION_STRING
);

const blobContainerClient = blobServiceClient.getContainerClient(
  process.env.AZURE_STORAGE_CONTAINER
);

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "CloudRecipe API is running",
  });
});

// Get all recipes
app.get("/api/recipes", async (req, res) => {
  try {
    const querySpec = {
      query: "SELECT * FROM c ORDER BY c.createdAt DESC",
    };

    const { resources } = await container.items.query(querySpec).fetchAll();
    res.json(resources);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Get one recipe
app.get("/api/recipes/:id", async (req, res) => {
  try {
    const querySpec = {
      query: "SELECT * FROM c WHERE c.id = @id",
      parameters: [{ name: "@id", value: req.params.id }],
    };

    const { resources } = await container.items.query(querySpec).fetchAll();

    if (resources.length === 0) {
      return res.status(404).json({ error: "Recipe not found" });
    }

    res.json(resources[0]);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Create recipe
app.post("/api/recipes", upload.single("image"), async (req, res) => {
  try {
    const id = uuidv4();
    let imageUrl = "";

    if (req.file) {
      const fileName = `${id}-${req.file.originalname}`;
      const blockBlobClient = blobContainerClient.getBlockBlobClient(fileName);

      await blockBlobClient.uploadData(req.file.buffer, {
        blobHTTPHeaders: {
          blobContentType: req.file.mimetype,
        },
      });

      imageUrl = blockBlobClient.url;
    }

    const recipe = {
      id,
      title: req.body.title,
      category: req.body.category,
      ingredients: req.body.ingredients,
      steps: req.body.steps,
      imageUrl,
      createdAt: new Date().toISOString(),
    };

    const { resource } = await container.items.create(recipe);
    res.status(201).json(resource);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Update recipe
app.put("/api/recipes/:id", async (req, res) => {
  try {
    const querySpec = {
      query: "SELECT * FROM c WHERE c.id = @id",
      parameters: [{ name: "@id", value: req.params.id }],
    };

    const { resources } = await container.items.query(querySpec).fetchAll();

    if (resources.length === 0) {
      return res.status(404).json({ error: "Recipe not found" });
    }

    const oldRecipe = resources[0];

    const updatedRecipe = {
      ...oldRecipe,
      title: req.body.title || oldRecipe.title,
      category: req.body.category || oldRecipe.category,
      ingredients: req.body.ingredients || oldRecipe.ingredients,
      steps: req.body.steps || oldRecipe.steps,
      updatedAt: new Date().toISOString(),
    };

    const { resource } = await container
      .item(oldRecipe.id, oldRecipe.category)
      .replace(updatedRecipe);

    res.json(resource);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Delete recipe
app.delete("/api/recipes/:id", async (req, res) => {
  try {
    const querySpec = {
      query: "SELECT * FROM c WHERE c.id = @id",
      parameters: [{ name: "@id", value: req.params.id }],
    };

    const { resources } = await container.items.query(querySpec).fetchAll();

    if (resources.length === 0) {
      return res.status(404).json({ error: "Recipe not found" });
    }

    const recipe = resources[0];

    await container.item(recipe.id, recipe.category).delete();

    res.json({
      message: "Recipe deleted successfully",
    });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.listen(PORT, () => {
  console.log(`CloudRecipe API running on port ${PORT}`);
});