import { v1 as uuid } from 'uuid'
import { makePhysical, type Physical, position } from '../../app/core/ecs/components/Physical'
import { ShapeType } from '../../app/core/type/ShapeType'
import type { PixijsDrawingAdapter } from '../../app/infra/drawing/PixijsDrawingAdapter'
import { EntityIds } from '../../app/test/entityIds'

export function makeHorizontalWall({
  startingX,
  endingX,
  positionY,
}: {
  startingX: number
  endingX: number
  positionY: number
}) {
  const physicals: Physical[] = []
  for (let x = startingX; x <= endingX; x++)
    physicals.push(makePhysical(uuid(), position(x, positionY), ShapeType.cell, true))
  return physicals
}

export function makeVerticalWall({
  startingY,
  endingY,
  positionX,
}: {
  startingY: number
  endingY: number
  positionX: number
}) {
  const physicals: Physical[] = []
  for (let y = startingY; y <= endingY; y++)
    physicals.push(makePhysical(uuid(), position(positionX, y), ShapeType.cell, true))
  return physicals
}

export const drawFixedEntities = (pixijsAdapter: PixijsDrawingAdapter): Promise<void> =>
  Promise.all(
    [
      makePhysical(EntityIds.playerBRobot, position(8, 8), ShapeType.robot, true),
      makePhysical(EntityIds.playerBTower, position(5, 5), ShapeType.tower, true),
    ].map((physical) => pixijsAdapter.refreshEntity(physical)),
  ).then(() => Promise.resolve())

export const drawMovingEntityPhysicals = (staringX: number, targetX: number) => {
  const physicals: Physical[] = []
  for (let x = staringX; x < targetX; x++)
    physicals.push(makePhysical(EntityIds.playerATower, position(x, 20), ShapeType.tower, true))
  return physicals
}

const startX = 0
const endX = 15
const startY = 0
const endY = 30
export const drawWalls = (pixijsAdapter: PixijsDrawingAdapter): Promise<void> =>
  Promise.all([
    ...makeHorizontalWall({ startingX: startX, endingX: endX, positionY: startY }).map((physical) =>
      pixijsAdapter.refreshEntity(physical),
    ),
    ...makeHorizontalWall({ startingX: startX, endingX: endX, positionY: endY }).map((physical) =>
      pixijsAdapter.refreshEntity(physical),
    ),
    ...makeVerticalWall({ startingY: startY + 1, endingY: endY - 1, positionX: startX }).map(
      (physical) => pixijsAdapter.refreshEntity(physical),
    ),
    ...makeVerticalWall({ startingY: startY + 1, endingY: endY - 1, positionX: endX }).map(
      (physical) => pixijsAdapter.refreshEntity(physical),
    ),
  ]).then(() => Promise.resolve())

const draw = (pixijsAdapter: PixijsDrawingAdapter, physical: Physical) =>
  pixijsAdapter.refreshEntity(physical)
export const drawOrErase = (
  physical: Physical | undefined,
  pixijsAdapter: PixijsDrawingAdapter,
  interval: NodeJS.Timeout,
) => (physical ? draw(pixijsAdapter, physical) : clearInterval(interval))
export const runInterval = (
  pixijsAdapter: PixijsDrawingAdapter,
  interval: NodeJS.Timeout,
  physicals: Physical[],
  waitingIntervalSeconds: number,
) =>
  setInterval(
    () => drawOrErase(physicals.shift(), pixijsAdapter, interval),
    waitingIntervalSeconds * 1000,
  )
