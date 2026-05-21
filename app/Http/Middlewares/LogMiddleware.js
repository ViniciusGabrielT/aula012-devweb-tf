import fs from 'fs';
import path from 'path';

const logFilePath = path.resolve(process.cwd(), 'storage', 'logs', 'log.txt');

const LogMiddleware = (req, res, next) => {
    const logEntry = `[${new Date().toISOString()}] ${req.method} :: ${req.originalUrl}\n`;

    // Log to console
    console.log(logEntry.trim());

    // Append log to file
    fs.appendFile(logFilePath, logEntry, (err) => {
        if (err) {
            console.error('Failed to write log:', err);
        }
    });

    // Continue to the next middleware or route handler
    next();
};

export default LogMiddleware;