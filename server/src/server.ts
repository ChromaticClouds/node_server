/**
 * Node modules
 */
import express from "express";

/**
 * Custom modules
 */
import { config } from "./config";
import { router } from "./routes";

const app = express();

(async () => {
  try {
    app.use('/', router);

    app.listen(config.PORT, () => {
      console.log(`Server running: http://localhost:${config.PORT}`);
    });
  } catch (err) {
    console.log('Server starting error: ', err);
  }
})();
