import app from './app.js';
import { env } from './config/env.js';

import './database/db.js';

app.listen(env.port, () => {
    console.log(
        `Server running in ${env.nodeEnv} mode on port ${env.port}`
    );
});
