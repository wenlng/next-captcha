/**
 * @Author Awen
 * @Date 2026/04/18
 * @Email wengaolng@gmail.com
 *
 */

export type LogLevel = 'none' | 'warn' | 'error' | 'debug';

/** Central logger used by the package. */
class Logger {
  private level: LogLevel = 'warn';

  /**
   * Set the active log level.
   */
  setLevel(level: LogLevel): void {
    this.level = level;
  }

  /**
   * Get the current log level.
   */
  getLevel(): LogLevel {
    return this.level;
  }

  /**
   * Write a warning log entry.
   */
  warn(...args: any[]): void {
    if (this.level === 'none') return;
    if (this.level === 'warn' || this.level === 'debug') {
      const message = args.map(arg =>
        typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
      ).join(' ');
      process.stderr.write(`[WARN] ${message}\n`);
    }
  }

  /**
   * Write an error log entry.
   */
  error(...args: any[]): void {
    if (this.level === 'none') return;
    if (this.level === 'error' || this.level === 'debug') {
      const message = args.map(arg =>
        typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
      ).join(' ');
      process.stderr.write(`[ERROR] ${message}\n`);
    }
  }

  /**
   * Write a debug log entry.
   */
  debug(...args: any[]): void {
    if (this.level === 'debug') {
      const message = args.map(arg =>
        typeof arg === 'object' ? JSON.stringify(arg) : String(arg)
      ).join(' ');
      process.stderr.write(`[DEBUG] ${message}\n`);
    }
  }
}

/** Export the singleton logger instance. */
export const logger = new Logger();

/** Initialize the logger from the environment when configured. */
if (process.env.NODE_CAPTCHA_LOG_LEVEL) {
  const envLevel = process.env.NODE_CAPTCHA_LOG_LEVEL.toLowerCase() as LogLevel;
  if (['none', 'warn', 'error', 'debug'].includes(envLevel)) {
    logger.setLevel(envLevel);
  }
}
