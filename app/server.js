const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(express.json());

// Home page
app.get("/", (req, res) => {
  res.send(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>Node.js Express App</title>
      <style>
        body { font-family: Arial, sans-serif; text-align: center; margin-top: 50px; }
        h1 { color: #333; }
      </style>
    </head>
    <body>
      <h1>Hola desde la app node.js con express</h1>
      <p>Endpoints disponibles:</p>
      <ul style="text-align: left; display: inline-block;">
        <li><strong>GET /</strong> - Esta página</li>
        <li><strong>GET /health</strong> - Health check</li>
        <li><strong>GET /info</strong> - Información de la app</li>
      </ul>
    </body>
    </html>
  `);
});

// Health check
app.get("/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// Info endpoint
app.get("/info", (req, res) => {
  res.json({
    name: "CI Pipeline Project",
    version: "1.0.0",
    framework: "Express.js",
    runtime: process.version,
    uptime: process.uptime(),
  });
});

// Start server
app.listen(PORT, () => {
  console.log("\n🚀 Server running at http://localhost:" + PORT);
  console.log("📝 Available endpoints:");
  console.log("   - GET /         → Home page");
  console.log("   - GET /health   → Health check");
  console.log("   - GET /info     → App info\n");
});

module.exports = app;
