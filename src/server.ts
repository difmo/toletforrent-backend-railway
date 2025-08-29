import { createServer } from "http";
import app from "./app.js";
import env from "./config/env.js";

const server = createServer(app);
const PORT = env.PORT;

server.listen(PORT, () => {
  console.log(`API running on http://0.0.0.0:${PORT}`);
});
