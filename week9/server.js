import http from 'http';
import os from 'os';
import path from 'path';
import fs from 'fs';
import EventEmitter from 'events';
import { fileURLToPath } from 'url';

// Fix for __filename and __dirname in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Custom EventEmitter
class MyEmitter extends EventEmitter {}
const myEvent = new MyEmitter();

// Event listeners
myEvent.on('request_received', () => {
    console.log("A request was received by the server");
});

myEvent.on('response_sent', () => {
    console.log("Response has been sent to client");
});

// Create server
const server = http.createServer((req, res) => {

    // Trigger event
    myEvent.emit('request_received');

    // OS module
    const systemInfo = {
        platform: os.platform(),
        architecture: os.arch(),
        freeMemory: os.freemem(),
        totalMemory: os.totalmem(),
        uptime: os.uptime()
    };

    // Path module
    const currentFile = path.basename(__filename);
    const currentDir = __dirname;

    // Response data
    let responseData = `
==== Custom Node.js Server ====

System Information:
Platform: ${systemInfo.platform}
Architecture: ${systemInfo.architecture}
Free Memory: ${systemInfo.freeMemory}
Total Memory: ${systemInfo.totalMemory}
System Uptime: ${systemInfo.uptime} seconds

Path Information:
Current File: ${currentFile}
Current Directory: ${currentDir}

Request URL: ${req.url}
Request Method: ${req.method}
`;

    // Send response
    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.write(responseData);
    res.end();

    // Trigger event
    myEvent.emit('response_sent');
});

// Start server
const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});