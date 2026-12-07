import { Application } from 'pixi.js'
import { v1 as uuid } from 'uuid'
import { ClientGameSystem } from '../../app/core/ecs/systems/ClientGameSystem'
import { createPlayerEvent } from '../../app/core/events/create/create'
import { PixijsControllerAdapter } from '../../app/infra/controller/PixijsControllerAdapter'
import { PixijsDrawingAdapter } from '../../app/infra/drawing/PixijsDrawingAdapter'
import { ProductionEventBus } from '../../app/infra/eventBus/ProductionEventBus'
import { WebClientEventInteractor } from '../../app/infra/eventInteractor/client/WebClientEventInteractor'
import { serverFullyQualifiedDomainName } from '../../app/infra/eventInteractor/config'
import { defaultHTTPWebServerPort } from '../../app/infra/eventInteractor/server/webServerInformation'
import { ProductionClientGameAdapters } from '../../app/infra/game/client/ProductionClientGameAdapters'
import { ConsoleLogger } from '../../app/infra/logger/consoleLogger'
import { shapeAssets } from './shapeAssets'

const loadClient = (
  playerId: string,
): { eventInteractor: WebClientEventInteractor; drawingAdapter: PixijsDrawingAdapter } => {
  const productionClientEventBus = new ProductionEventBus(new ConsoleLogger('eventBus'))
  const pixiApplication = new Application()
  const controllerAdapter = new PixijsControllerAdapter(productionClientEventBus, pixiApplication)
  const productionClientDrawingAdapter = new PixijsDrawingAdapter(
    shapeAssets,
    new ConsoleLogger('drawingAdapter'),
    pixiApplication,
  )
  const productionClientEventInteractor = new WebClientEventInteractor({
    serverFullyQualifiedDomainName,
    webServerPort: defaultHTTPWebServerPort,
    clientId: playerId,
    eventBus: productionClientEventBus,
    logger: new ConsoleLogger('webClientEventInteractor'),
  })

  productionClientEventBus.setGameSystem(
    new ClientGameSystem(
      new ProductionClientGameAdapters(
        productionClientDrawingAdapter,
        productionClientEventInteractor,
        playerId,
        controllerAdapter,
      ),
    ),
  )
  return {
    eventInteractor: productionClientEventInteractor,
    drawingAdapter: productionClientDrawingAdapter,
  }
}
const playerId = uuid()
const { drawingAdapter, eventInteractor } = loadClient(playerId)

drawingAdapter
  .start()
  .then(() => eventInteractor.start())
  .then(() => eventInteractor.sendEventToClient(createPlayerEvent))
