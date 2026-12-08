import type { Logger, LoggerName } from '../../core/port/Logger'

export class ConsoleLogger implements Logger {
  constructor(loggerName: LoggerName) {
    this.loggerName = loggerName
  }

  info(message?: unknown, ...optionalParams: unknown[]): void {
    console.log(`[${this.isoDate()}]`, '[INFO]', this.loggerName, message, ...optionalParams)
  }

  warn(message?: unknown, ...optionalParams: unknown[]): void {
    console.log(`[${this.isoDate()}]`, '[WARN]', this.loggerName, message, ...optionalParams)
  }

  debug(message?: unknown, ...optionalParams: unknown[]): void {
    console.log(`[${this.isoDate()}]`, '[DEBUG]', this.loggerName, message, ...optionalParams)
  }

  error(message?: unknown, ...optionalParams: unknown[]): void {
    console.log(`[${this.isoDate()}]`, '[ERROR]', this.loggerName, message, ...optionalParams)
  }

  private isoDate(): string {
    return new Date(Date.now()).toISOString()
  }

  private loggerName: LoggerName
}
