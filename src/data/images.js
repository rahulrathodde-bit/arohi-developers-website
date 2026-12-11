/**
 * Photo library.
 *
 * These are royalty-free stock photographs (Unsplash licence) used as
 * placeholders until real Arohi Developers site photos are available.
 *
 * TO USE YOUR OWN PHOTOS: put the file in /public/images/ (e.g. /public/images/site-1.jpg)
 * and replace the value below with its path, e.g.  hero: '/images/site-1.jpg'
 */

const unsplash = (id) => `https://images.unsplash.com/photo-${id}`

export const photos = {
  hero: unsplash('1628740106919-0a1b85f9328c'), // excavator silhouette at sunset (shown mirrored in the hero)
  backhoeMuddy: unsplash('1792329033000-628c913fe2ae'),
  backhoeDigging: unsplash('1759579479871-19dfbc9c39ba'),
  backhoeArm: unsplash('1759579480718-5b9a35df3178'),
  backhoeSand: unsplash('1760011604179-b75b048fd19f'),
  backhoeField: unsplash('1762291270825-0a49ab389d05'),
  backhoeNight: unsplash('1780319233376-e3c0235a0055'),
  backhoeCity: unsplash('1780318952913-5f2fb2112448'),
  backhoeRoad: unsplash('1783753444909-58d529200e79'),
  wheelLoader: unsplash('1629807473015-41699c4471b5'),
  frontLoader: unsplash('1575642975010-983c53b3eeb9'),
  loaderStreet: unsplash('1652922660696-60c68ec51582'),
  excavatorRocks: unsplash('1664312616511-81fe2e745cb3'),
  excavatorLoadingTruck: unsplash('1575281923032-f40d94ef6160'),
  excavatorMound: unsplash('1630288214173-a119cf823388'),
  dozerClearing: unsplash('1630288214117-5ebf6c9de343'),
  excavatorField: unsplash('1612686817827-e6a01aaa0131'),
  excavatorDirtPile: unsplash('1685555809025-0fe60ab6df46'),
  excavatorRubble: unsplash('1678944827354-fb54b9040a04'),
  aerialEarthworks: unsplash('1748848436533-f7583dce22b6'),
  excavatorSite: unsplash('1783753445140-7de87b0e90f3'),
  excavatorYellow: unsplash('1780417937945-597f75ed0935'),
  excavatorNight: unsplash('1762438441913-cd4ec8da39d8'),
  trench: unsplash('1790767900100-249b668f9a4b'),
  earthHill: unsplash('1630288215006-a7058b0bfd89'),
  miniExcavator: unsplash('1783853414502-5f5d13ee2057'),
  excavatorDumpTruck: unsplash('1794577766515-7a84340b4960'),
  excavatorDemolition: unsplash('1780417944090-5f66a20e3390'),
  foundationPit: unsplash('1724927033407-bd028a470cec'),
}

/** Build an optimised, resized image URL (works for Unsplash; local paths are returned as-is). */
export function imgSrc(src, width = 1200, height) {
  if (!src.startsWith('https://images.unsplash.com')) return src
  const h = height ? `&h=${height}` : ''
  return `${src}?auto=format&fit=crop&w=${width}${h}&q=72`
}

export function imgSrcSet(src, widths = [480, 800, 1200, 1600]) {
  if (!src.startsWith('https://images.unsplash.com')) return undefined
  return widths.map((w) => `${imgSrc(src, w)} ${w}w`).join(', ')
}
