import express from "express";
import { time } from "node:console";

const app = express();
const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.json({
        message: "Hello from the Container!",
        service: "hello-node",
        pod: process.env.POD_NAME || "unknown",
        time: new Date().toISOString(),
    });
});

app.get("/ready", (req, res) => { res.status(200).send("ready"); });
app.get("/health", (req, res) => { res.status(200).send("healthy"); });


app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});