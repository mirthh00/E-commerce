// Filename - server.js file
import config from './src/amplifyconfiguration.js'; 
import { Amplify } from 'aws-amplify';

import next from "next";
import { createServer } from "http";


const app = next({ dev: process.env.NODE_ENV !== "production" });
Amplify.configure(config);
app.prepare().then(() => {
    const server = createServer((req, res) => {
    
        // Handle API routes
        if (req.url.startsWith("/api")) {
        
            // Your API handling logic here
        } else {
        
            // Handle Next.js routes
            return app.getRequestHandler()(req, res);
        }
    });
    server.listen(3000, (err) => {
        if (err) throw err;
        console.log("> Ready on http://localhost:3000");
    });
});
