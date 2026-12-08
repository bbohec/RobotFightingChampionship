import { Application } from 'pixi.js'
import { PixijsControllerAdapter } from '../../app/infra/controller/PixijsControllerAdapter'
import { PixijsDrawingAdapter } from '../../app/infra/drawing/PixijsDrawingAdapter'
import { InMemoryEventBus } from '../../app/infra/eventBus/InMemoryEventBus'
import { ConsoleLogger } from '../../app/infra/logger/consoleLogger'
import { EntityIds } from '../../app/test/entityIds'
import { shapeAssets } from './shapeAssets'
import { drawFixedEntities, drawMovingEntityPhysicals, drawWalls, runInterval } from './utils'

const inMemoryEventBus = new InMemoryEventBus()
const drawingAdapterLogger = new ConsoleLogger('drawingAdapter')
const eventBusLogger = new ConsoleLogger('eventBus')
const pixiApp = new Application()
const pixijsControllerAdapter = new PixijsControllerAdapter(inMemoryEventBus, pixiApp)
const pixijsDrawingAdapter = new PixijsDrawingAdapter(shapeAssets, drawingAdapterLogger, pixiApp)

const waitingIntervalSeconds = 0.03
const waitingTimeSeconds = 3

pixijsDrawingAdapter
  .start()
  .then(() =>
    Promise.all([drawFixedEntities(pixijsDrawingAdapter), drawWalls(pixijsDrawingAdapter)]),
  )
  .then(() => {
    drawingAdapterLogger.info(
      pixijsDrawingAdapter.absolutePositionByEntityId(EntityIds.playerBRobot),
    )
    drawingAdapterLogger.info(pixijsDrawingAdapter.retrieveResolution())
    drawingAdapterLogger.info(
      pixijsDrawingAdapter.retrieveDrawnEntities().get(EntityIds.playerBRobot),
    )
  })
  .then(() => setTimeout(() => pixijsDrawingAdapter.eraseAll(), waitingTimeSeconds * 10_000))
  .catch((error) => {
    throw error
  })

const interval: NodeJS.Timeout = setTimeout(
  () =>
    runInterval(
      pixijsDrawingAdapter,
      interval,
      drawMovingEntityPhysicals(10, 80),
      waitingIntervalSeconds,
    ),
  waitingTimeSeconds * 1000,
)

setTimeout(
  () => pixijsControllerAdapter.activate(EntityIds.playerAPointer),
  waitingTimeSeconds * 1000,
)
setTimeout(() => eventBusLogger.info(inMemoryEventBus.events), waitingTimeSeconds * 1000 * 3)
