export class Logger {
  private static getTimestamp(): string {
    return new Date().toISOString();
  }

  static info(message: string): void {
    console.log(`[${this.getTimestamp()}] ℹ️  INFO: ${message}`);
  }

  static success(message: string): void {
    console.log(`[${this.getTimestamp()}] ✅ SUCCESS: ${message}`);
  }

  static error(message: string): void {
    console.error(`[${this.getTimestamp()}] ❌ ERROR: ${message}`);
  }

  static warn(message: string): void {
    console.warn(`[${this.getTimestamp()}] ⚠️  WARN: ${message}`);
  }

  static debug(message: string): void {
    console.log(`[${this.getTimestamp()}] 🐛 DEBUG: ${message}`);
  }
}

