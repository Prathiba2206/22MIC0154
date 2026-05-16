const fs = require('fs');

class Logger {
    constructor() {
        this.logFile = 'application.log';
    }

    info(message, data = {}) {
        this._log('INFO', message, data);
    }

    error(message, error = {}) {
        this._log('ERROR', message, error);
    }

    debug(message, data = {}) {
        this._log('DEBUG', message, data);
    }

    _log(level, message, data) {
        const timestamp = new Date().toISOString();
        const logEntry = `[${timestamp}] [${level}] ${message} ${JSON.stringify(data)}\n`;
        process.stdout.write(logEntry);
    }
}

module.exports = new Logger();
