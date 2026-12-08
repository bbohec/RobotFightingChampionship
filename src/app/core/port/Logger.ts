export interface Logger {
  info(message?: unknown, ...optionalParams: unknown[]): void
  warn(message?: unknown, ...optionalParams: unknown[]): void
  debug(message?: unknown, ...optionalParams: unknown[]): void
  error(message?: unknown, ...optionalParams: unknown[]): void
}
export const LoggerNames = [
  'default',
  'eventBus',
  'expressInstance',
  'drawingAdapter',
  'controllerAdapter',
  'webServerEventInteractor',
  'webClientEventInteractor',
] as const
export type LoggerName = (typeof LoggerNames)[number]
