// server.js — Docker Dashboard Backend

const express = require("express");
const { exec } = require("child_process");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

// Helper to execute Docker commands
function run(cmd, res) {
  exec(cmd, (err, stdout, stderr) => {
    if (err) return res.send(stderr);
    res.send(stdout);
  });
}

// Docker routes
app.get("/pull", (req, res) => run("docker pull nginx", res));
app.get("/images", (req, res) => run("docker images", res));
app.get("/run", (req, res) => run("docker run -d -p 8080:80 --name nginx_demo nginx", res));
app.get("/ps", (req, res) => run("docker ps", res));
app.get("/stop", (req, res) => run("docker stop nginx_demo", res));
app.get("/rm", (req, res) => run("docker rm nginx_demo", res));

// Start the server
app.listen(5000, () => console.log("✅ Docker Dashboard backend running at http://localhost:5000"));
