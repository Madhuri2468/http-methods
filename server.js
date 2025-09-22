// server.js
const http = require("http");

const server = http.createServer((req, res) => {
  // Set header for JSON response
  res.setHeader("Content-Type", "application/json");

  if (req.method === "GET" && req.url === "/api/hello") {
    // Handle GET request
    res.writeHead(200); // OK
    res.end(JSON.stringify({ message: "Hello from GET request" }));
  } 
  else if (req.method === "POST" && req.url === "/api/submit") {
    // Handle POST request
    let body = "";

    // Collect data chunks
    req.on("data", chunk => {
      body += chunk.toString();
    });

    // When data received completely
    req.on("end", () => {
      res.writeHead(201); // Created
      res.end(JSON.stringify({ message: "Data received", data: body }));
    });
  } 
  else {
    // Handle Not Found
    res.writeHead(404); // Not Found
    res.end(JSON.stringify({ error: "Route not found" }));
  }
});

// Start server
server.listen(4000, () => {
  console.log("Server running at http://localhost:4000/");
});
