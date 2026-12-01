import { config } from "./config/env.js";
import app from "./app";
import { initDB } from "./config/db.js";


const PORT: number = config.port;

const startServer =async () => {
  try {
    initDB();
    app.listen(PORT, () => {
      console.log(`The server is running at port: ${PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
};

startServer();
