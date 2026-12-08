import type { ControllerPort } from '../../core/port/ControllerPort'

export class InMemoryControllerAdapter implements ControllerPort {
  activate(_pointerId: string): Promise<void> {
    this.isInteractive = true
    return Promise.resolve()
  }

  isInteractive: boolean = false
}
