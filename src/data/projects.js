/**
 * PROJECT GALLERY
 * These are placeholder photographs showing the type of work we do.
 * Replace each `image` with a real project photo (put it in /public/images/projects/)
 * and update the title and location. Add or remove entries as you like.
 */
import { photos } from './images'

export const projectCategories = [
  'All',
  'Excavation Projects',
  'Foundation Works',
  'Land Development',
  'Site Preparation',
  'JCB Works',
  'Earthmoving Projects',
]

export const projects = [
  { image: photos.foundationPit, category: 'Foundation Works', title: 'Building foundation excavation', alt: 'Foundation excavation pit beside a building under construction' },
  { image: photos.backhoeDigging, category: 'JCB Works', title: 'JCB digging and loading', alt: 'JCB backhoe loader digging into gravel' },
  { image: photos.excavatorMound, category: 'Excavation Projects', title: 'Soil excavation', alt: 'Excavator working on a mound of excavated earth' },
  { image: photos.aerialEarthworks, category: 'Earthmoving Projects', title: 'Bulk earthworks', alt: 'Aerial view of earthmoving work on sandy terrain' },
  { image: photos.dozerClearing, category: 'Land Development', title: 'Land clearing and levelling', alt: 'Machine clearing land near a tree line' },
  { image: photos.excavatorField, category: 'Site Preparation', title: 'Site preparation', alt: 'Excavator preparing an open site for construction' },
  { image: photos.trench, category: 'Excavation Projects', title: 'Trench excavation', alt: 'Narrow trench excavated with a compact excavator' },
  { image: photos.backhoeCity, category: 'JCB Works', title: 'Urban site JCB work', alt: 'Backhoe loader working at an urban construction site' },
  { image: photos.excavatorLoadingTruck, category: 'Earthmoving Projects', title: 'Soil shifting and loading', alt: 'Excavator loading soil into a dump truck' },
  { image: photos.excavatorRubble, category: 'Site Preparation', title: 'Debris clearance', alt: 'Excavator clearing rubble at a commercial site' },
  { image: photos.earthHill, category: 'Land Development', title: 'Plot development', alt: 'Earthmoving machine working on a hillside plot' },
  { image: photos.excavatorDirtPile, category: 'Foundation Works', title: 'Basement excavation', alt: 'Excavator beside a large pile of excavated soil' },
  { image: photos.backhoeField, category: 'JCB Works', title: 'Backhoe loader on site', alt: 'Yellow backhoe loader on an open site' },
  { image: photos.excavatorRocks, category: 'Excavation Projects', title: 'Rocky ground excavation', alt: 'Excavator working on rocky ground' },
  { image: photos.miniExcavator, category: 'Site Preparation', title: 'Compact site work', alt: 'Compact excavator digging in a green field' },
  { image: photos.excavatorDemolition, category: 'Earthmoving Projects', title: 'Earth and debris handling', alt: 'Excavator handling earth and debris' },
]
