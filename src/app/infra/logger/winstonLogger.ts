import * as Winston from 'winston'
import type { Logger } from '../../core/port/Logger'

export class WinstonLogger implements Logger {
  info(message?: unknown, ...optionalParams: unknown[]): void {
    this.winstonLogger.info(String(message), ...optionalParams)
  }

  warn(message?: unknown, ...optionalParams: unknown[]): void {
    this.winstonLogger.warn(String(message), ...optionalParams)
  }

  debug(message?: unknown, ...optionalParams: unknown[]): void {
    this.winstonLogger.debug(String(message), ...optionalParams)
  }

  error(message?: unknown, ...optionalParams: unknown[]): void {
    this.winstonLogger.error(String(message), ...optionalParams)
  }

  private winstonLogger = Winston.createLogger({
    format: Winston.format.combine(Winston.format.timestamp(), Winston.format.simple()),
    transports: [new Winston.transports.Console()],
  })
}
