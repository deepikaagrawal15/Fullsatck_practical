const http = require('http');
const fs = require('fs');
const os = require('os');
const PORT = 3000;
const server = http.createServer((req, res) => {
    if (req.method === 'GET' && req.url === '/updateUser') {
        const timestamp = new Date().toISOString();
        fs.appendFile('visitors.log', `Visitor at ${timestamp}\n`, (err) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error updating user log');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/plain' });
                res.end('User log updated');
            }
        });
    } else if (req.method === 'GET' && req.url === '/saveLog') {
        fs.readFile('visitors.log', 'utf8', (err, data) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error reading log file');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/plain' });
                res.end(data);
            }
        });
    } else if (req.method === 'POST' && req.url === '/backup') {
        fs.copyFile('visitors.log', 'backup.log', (err) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error backing up log file');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/plain' });
                res.end('Log file backed up successfully');
            }
        });
    } else if (req.method === 'GET' && req.url === '/clearLog') {
        fs.writeFile('visitors.log', '', (err) => {
            if (err) {
                res.writeHead(500, { 'Content-Type': 'text/plain' });
                res.end('Error clearing log file');
            } else {
                res.writeHead(200, { 'Content-Type': 'text/plain' });
                res.end('Log file cleared successfully');
            }
        });
    } else if (req.method === 'GET' && req.url === '/serverInfo') {
        const serverInfo = {
            platform: os.platform(),
            cpuArch: os.arch(),
            totalMemory: os.totalmem(),
            freeMemory: os.freemem(),
            uptime: os.uptime()
        };
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(serverInfo));
    } else {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Route not found');
    }
});