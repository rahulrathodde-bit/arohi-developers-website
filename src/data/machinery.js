/**
 * MACHINERY
 * Model names and specifications are not listed yet (shown as "Shared on enquiry").
 * Replace `details` with real information when ready, e.g. { label: 'Model', value: '...' }
 * and replace photos with pictures of your own machines.
 */
import { photos } from './images'

export const machinery = [
  {
    id: 'jcb-backhoe-loader',
    name: 'JCB Backhoe Loader',
    cta: 'Book Your JCB Service',
    image: photos.backhoeSand,
    imageAlt: 'Yellow JCB backhoe loader parked on sandy ground',
    description:
      'Our main workhorse for excavation, trenching, loading, levelling and site clean-up. Ideal for residential plots, roads and medium-sized construction sites.',
    uses: ['Excavation & trenching', 'Loading & unloading', 'Levelling & backfilling', 'Debris removal'],
    details: [
      { label: 'Model & specifications', value: 'Shared on enquiry' },
      { label: 'Availability', value: 'On enquiry' },
    ],
  },
  {
    id: 'excavation-machinery',
    name: 'Excavation Machinery',
    image: photos.excavatorSite,
    imageAlt: 'Excavator working at a construction site',
    description:
      'Machinery for foundation digging, trench excavation and earth cutting where depth, reach and accuracy matter.',
    uses: ['Foundation excavation', 'Trench excavation', 'Earth cutting', 'Soil excavation'],
    details: [
      { label: 'Model & specifications', value: 'Shared on enquiry' },
      { label: 'Availability', value: 'On enquiry' },
    ],
  },
  {
    id: 'earthmoving-equipment',
    name: 'Earthmoving Equipment',
    image: photos.wheelLoader,
    imageAlt: 'Yellow loader moving soil on a sandy earthmoving site',
    description:
      'Equipment for moving, shifting and spreading soil across larger areas during land development and construction earthworks.',
    uses: ['Soil shifting', 'Cutting & filling', 'Ground levelling', 'Land development'],
    details: [
      { label: 'Model & specifications', value: 'Shared on enquiry' },
      { label: 'Availability', value: 'On enquiry' },
    ],
  },
  {
    id: 'construction-site-machinery',
    name: 'Construction Site Machinery',
    image: photos.excavatorDumpTruck,
    imageAlt: 'Excavator and dump truck working together at a construction site',
    description:
      'Supporting machinery for site preparation, loading and material handling to keep your construction work moving.',
    uses: ['Site preparation', 'Material loading', 'Site clearance', 'Construction support'],
    details: [
      { label: 'Model & specifications', value: 'Shared on enquiry' },
      { label: 'Availability', value: 'On enquiry' },
    ],
  },
]
