
const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();
const PORT = 3000;

app.use(express.json());

const mongoUrl =
    process.env.MONGO_URL || "mongodb://localhost:27017";

let db;

async function startServer() {
    const client = new MongoClient(mongoUrl);
    await client.connect();

    db = client.db("studentdb");

    app.get("/", (req, res) => {
        res.send("Node.js application is running successfully!");
    });

    app.get("/health", (req, res) => {
        res.json({ status: "healthy" });
    });

    app.post("/students", async (req, res) => {
        const result = await db.collection("students").insertOne(req.body);
        res.json(result);
    });

    app.get("/students", async (req, res) => {
        const students = await db.collection("students").find().toArray();
        res.json(students);
    });

    app.listen(PORT, "0.0.0.0", () => {
        console.log(`Server running on port ${PORT}`);
    });
}

startServer().catch(console.error);
