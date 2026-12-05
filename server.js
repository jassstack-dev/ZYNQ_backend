

import app from "./src/app.js";

import dns from "node:dns";

dns.setServers(["8.8.8.8", "8.8.4.4"]);






const PORT = process.env.PORT || 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
});