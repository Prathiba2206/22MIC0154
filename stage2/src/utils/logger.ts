class FrontendLogger {
  private logHistory: string[] = [];

  info(msg: string, meta?: any) {
    this.capture('INFO', msg, meta);
  }

  error(msg: string, meta?: any) {
    this.capture('ERROR', msg, meta);
  }

  warn(msg: string, meta?: any) {
    this.capture('WARN', msg, meta);
  }

  private capture(level: string, msg: string, meta?: any) {
    const timestamp = new Date().toISOString();
    let formatted = `[${timestamp}] [${level}] ${msg}`;
    if (meta) {
      formatted += ` | ${JSON.stringify(meta)}`;
    }
    
    this.logHistory.push(formatted);
  }

  getHistory() {
    return this.logHistory;
  }
}

export const appLogger = new FrontendLogger();
