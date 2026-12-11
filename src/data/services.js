/**
 * SERVICES
 * Edit titles, descriptions and the list of works freely.
 * Remove any line for a service you do not offer.
 */
import { photos } from './images'

export const serviceCategories = [
  {
    id: 'jcb-works',
    icon: 'Tractor',
    title: 'JCB Works',
    image: photos.backhoeDigging,
    imageAlt: 'Yellow JCB backhoe loader digging gravel at a Pune construction site',
    summary:
      'Versatile JCB backhoe work for digging, trenching, levelling, loading and site clean-up on residential and commercial sites.',
    description:
      'Our JCB backhoe loaders handle a wide range of everyday site work, from foundation digging and trenching to levelling, debris removal and loading. Operated by experienced hands, they get your site ready quickly and safely.',
    items: [
      { name: 'JCB Excavation Works', text: 'General digging and excavation using JCB backhoe loaders.' },
      { name: 'Foundation Excavation', text: 'Digging for footings and foundations to the required depth.' },
      { name: 'Trenching Works', text: 'Neat, controlled trenches for pipelines, cables and drainage.' },
      { name: 'Earth Cutting', text: 'Cutting earth to reach planned levels and profiles.' },
      { name: 'Soil Excavation', text: 'Removing soil from plots, pits and work areas.' },
      { name: 'Site Levelling', text: 'Levelling uneven ground for construction or use.' },
      { name: 'Land Clearing', text: 'Clearing shrubs, loose material and obstructions from land.' },
      { name: 'Debris Removal', text: 'Lifting and clearing construction debris and waste material.' },
      { name: 'Construction Site Preparation', text: 'Getting the site ready before construction begins.' },
      { name: 'Backfilling and Earth Filling', text: 'Refilling excavations and raising ground with earth.' },
      { name: 'Loading and Unloading', text: 'Loading soil, murum and material into trucks and tippers.' },
      { name: 'Excavation for Drainage Works', text: 'Digging for drains, chambers and stormwater lines.' },
      { name: 'Road and Plot Excavation', text: 'Excavation for internal roads, approach roads and plots.' },
    ],
  },
  {
    id: 'earthmoving',
    icon: 'Mountain',
    title: 'Earthmoving Works',
    image: photos.excavatorLoadingTruck,
    imageAlt: 'Excavator loading soil into a dump truck during earthmoving work',
    summary:
      'Planned earthmoving for land development and construction, including soil shifting, cutting, filling and ground levelling.',
    description:
      'For larger areas we plan and carry out earthmoving in stages: cutting, shifting and filling soil to bring land to the levels your project needs, ready for the next phase of construction.',
    items: [
      { name: 'Large-Scale Earthmoving', text: 'Moving large volumes of earth across bigger sites.' },
      { name: 'Land Development', text: 'Shaping raw land into usable, buildable ground.' },
      { name: 'Soil Shifting', text: 'Relocating soil within the site or loading it out.' },
      { name: 'Ground Levelling', text: 'Bringing ground to an even, workable level.' },
      { name: 'Earth Cutting and Filling', text: 'Balancing cut and fill to achieve design levels.' },
      { name: 'Site Preparation', text: 'Preparing the ground for foundations and structures.' },
      { name: 'Construction Earthworks', text: 'Earthwork support throughout construction projects.' },
    ],
  },
  {
    id: 'excavation',
    icon: 'Shovel',
    title: 'Excavation Works',
    image: photos.excavatorDirtPile,
    imageAlt: 'Excavator working beside a large soil pile at a building excavation site',
    summary:
      'Accurate excavation for building foundations, commercial and residential plots, trenches and general construction.',
    description:
      'Good construction starts with accurate excavation. We dig to the dimensions and depths your engineers specify, keep the work area orderly, and coordinate with your site team for a smooth handover.',
    items: [
      { name: 'Building Foundation Excavation', text: 'Excavation for building footings, rafts and plinths.' },
      { name: 'Commercial Site Excavation', text: 'Excavation for shops, offices and commercial projects.' },
      { name: 'Residential Plot Excavation', text: 'Excavation for bungalows, row houses and residential buildings.' },
      { name: 'Trench Excavation', text: 'Trenches for utilities, pipelines and foundations.' },
      { name: 'General Construction Excavation', text: 'All-round excavation support for construction work.' },
    ],
  },
  {
    id: 'site-development',
    icon: 'LandPlot',
    title: 'Site Development',
    image: photos.dozerClearing,
    imageAlt: 'Earthmoving machine clearing and levelling land for site development',
    summary:
      'Turning open land into a ready-to-build site with clearance, plot development, levelling, filling and compaction.',
    description:
      'We help landowners, builders and developers prepare plots for construction, from first clearance to levelling, soil filling and compaction, so the site is ready for the next stage.',
    items: [
      { name: 'Land Preparation', text: 'Preparing land for construction or development.' },
      { name: 'Plot Development', text: 'Developing plots with levelling, access and filling.' },
      { name: 'Ground Levelling', text: 'Levelling ground for uniform, stable surfaces.' },
      { name: 'Site Clearance', text: 'Clearing vegetation, debris and loose material.' },
      { name: 'Soil Filling and Compaction', text: 'Filling soil in layers and compacting for stability.' },
    ],
  },
]

/** Flat list used by the enquiry form drop-down. */
export const serviceOptions = [
  ...serviceCategories.map((c) => c.title),
  'Foundation Excavation',
  'Land Clearing & Debris Removal',
  'Loading and Unloading',
  'Other / Not sure',
]
