import heroCraneImg from '../assets/images/hero_crawler_boom_1795360183376.jpg';
import constructionLiftImg from '../assets/images/construction_structural_lift_1795360198878.jpg';
import machineryMoveImg from '../assets/images/industrial_machinery_move_1795360194342.jpg';
import infrastructureBridgeImg from '../assets/images/infrastructure_bridge_crane_1795360169177.jpg';
import equipmentLoadingImg from '../assets/images/equipment_loading_yard_1795360161487.jpg';
import warehouseHandlingImg from '../assets/images/warehouse_factory_handling_1795360171736.jpg';
import towerCraneImg from '../assets/images/tower_crane_skyline_1795360170729.jpg';
import duskCtaImg from '../assets/images/cta_dusk_crane_silhouette_1795360180917.jpg';

export const MEDIA = {
  heroCrane: heroCraneImg,
  constructionLift: constructionLiftImg,
  machineryMove: machineryMoveImg,
  infrastructureBridge: infrastructureBridgeImg,
  equipmentLoading: equipmentLoadingImg,
  warehouseHandling: warehouseHandlingImg,
  towerCrane: towerCraneImg,
  duskCta: duskCtaImg,
} as const;

export const COMPANY_INFO = {
  name: 'Kestrel Crane & Lift',
  phoneDisplay: '+1 (503) 555-0194',
  phoneHref: 'tel:+15035550194',
  email: 'projects@kestrelcranelift.com',
  emailHref: 'mailto:projects@kestrelcranelift.com',
  address: '420 Industrial Park Way, Suite B, Portland, OR 97217',
  hours: 'Monday – Saturday, 06:30 – 18:30 (Scheduled Out-of-Hours Lifts by Arrangement)',
  serviceRegion: 'Serving Regional Commercial, Industrial & Infrastructure Project Sites',
};

export type ServiceIconKey =
  | 'construction-materials'
  | 'industrial-machinery'
  | 'loading-unloading'
  | 'structural-components'
  | 'equipment-relocation'
  | 'infrastructure-support'
  | 'factory-warehouse'
  | 'machinery-installation';

export type ServiceLayoutVariant =
  | 'editorial-split'
  | 'blueprint-spec'
  | 'asymmetric-gallery'
  | 'process-led';

export interface ServiceItem {
  slug: string;
  index: string;
  title: string;
  shortTitle: string;
  summary: string;
  heroHeadline: string;
  heroSubheadline: string;
  intro: string;
  secondaryDetail: string;
  image: string;
  secondaryImage: string;
  imageAlt: string;
  iconKey: ServiceIconKey;
  layoutVariant: ServiceLayoutVariant;
  typicalApplications: string[];
  projectRequirements: { label: string; detail: string }[];
  relatedSlugs: string[];
  faqs: { q: string; a: string }[];
  metaTitle: string;
  metaDescription: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'heavy-construction-material-lifting',
    index: '01',
    title: 'Lifting Heavy Construction Materials',
    shortTitle: 'Construction Material Lifting',
    summary:
      'Support construction projects that require the movement and positioning of heavy building materials.',
    heroHeadline: 'Controlled Vertical Movement for Heavy Building Materials',
    heroSubheadline:
      'Dependable crane rental and lifting coordination for precast panels, timber trusses, steel bundles, and bulk structural deliveries on active jobsites.',
    intro:
      'Construction schedules rely on moving dense, oversized materials from delivery staging zones directly to upper decks, foundations, and structural frames without site bottlenecks. We supply suitable mobile and site crane solutions tailored to your load profile and working radius.',
    secondaryDetail:
      'From multi-storey commercial builds to civil concrete pours and facade staging, our team works directly with site managers to review access corridors, ground bearing zones, and delivery sequencing before equipment arrives.',
    image: MEDIA.constructionLift,
    secondaryImage: MEDIA.towerCrane,
    imageAlt: 'All-terrain mobile crane hoisting heavy structural building materials on a construction site',
    iconKey: 'construction-materials',
    layoutVariant: 'editorial-split',
    typicalApplications: [
      'Hoisting precast concrete panels, floor slabs, and architectural facade sections',
      'Lifting bundled structural steel, rebar cages, and formwork tables to upper levels',
      'Placing prefabricated roof trusses, glulam beams, and MEP rooftop assemblies',
      'Staging bulk building materials across multi-level or restricted-access jobsites',
    ],
    projectRequirements: [
      { label: 'Load Weight & Dimensions', detail: 'Approximate unit weight, length, and designated lifting points for the heaviest pick.' },
      { label: 'Working Radius & Height', detail: 'Horizontal reach from crane setup location to final placement elevation.' },
      { label: 'Ground & Access Conditions', detail: 'Site entry widths, overhead clearances, and paved or compacted setup surfaces.' },
      { label: 'Delivery Sequence', detail: 'Truck staging timing and coordination with on-site rigging and receiving crews.' },
    ],
    relatedSlugs: ['structural-component-installation', 'loading-and-unloading-equipment', 'infrastructure-project-lifting-support'],
    faqs: [
      {
        q: 'Can you support recurring material lifts across multiple construction phases?',
        a: 'Yes. We arrange both single-day material hoists and scheduled multi-phase crane hire aligned with your concrete, steel, and envelope delivery milestones.',
      },
      {
        q: 'What should our site team prepare before crane arrival for heavy material lifting?',
        a: 'Clear vehicle access, a level and stable setup area for outriggers, overhead obstacle clearance, and confirmed delivery arrival windows help keep the lift orderly.',
      },
    ],
    metaTitle: 'Heavy Construction Material Lifting | Kestrel Crane & Lift',
    metaDescription: 'Professional crane rental for lifting heavy construction materials, precast panels, roof trusses, and steel assemblies on commercial and civil jobsites.',
  },
  {
    slug: 'industrial-machinery-moving',
    index: '02',
    title: 'Moving Industrial Machinery',
    shortTitle: 'Industrial Machinery Moving',
    summary:
      'Assist with moving industrial machinery between designated locations.',
    heroHeadline: 'Methodical Lifting & Movement of Industrial Plant Equipment',
    heroSubheadline:
      'Planned crane and heavy rigging support for transferring production units, presses, turbines, and manufacturing assemblies between bays or facilities.',
    intro:
      'Industrial machinery often combines concentrated mass with delicate housings, offset centres of gravity, and tight plant clearances. Moving these assets requires careful rigging geometry, balanced load distribution, and measured lifting control.',
    secondaryDetail:
      'We coordinate with plant engineers and maintenance teams to plan each transfer path—whether moving a single heavy production unit across a facility yard or lifting machinery out for overhaul and replacement.',
    image: MEDIA.machineryMove,
    secondaryImage: MEDIA.warehouseHandling,
    imageAlt: 'Industrial mobile crane and heavy rigging straps lifting a matte-steel turbine inside a manufacturing facility',
    iconKey: 'industrial-machinery',
    layoutVariant: 'blueprint-spec',
    typicalApplications: [
      'Moving CNC machining centres, hydraulic presses, and stamping machinery',
      'Transferring industrial turbines, compressors, and process vessels',
      'Relocating production line modules between plant bays and staging areas',
      'Extracting legacy manufacturing assets during facility upgrades or shutdowns',
    ],
    projectRequirements: [
      { label: 'Machine Drawings & Weight', detail: 'Manufacturer lifting points, total mass, and centre-of-gravity notes where available.' },
      { label: 'Doorway & Overhead Clearance', detail: 'Roof truss heights, overhead crane tracks, door apertures, and floor slab limits.' },
      { label: 'Rigging Hardware Needs', detail: 'Spreader beams, protective slings, and non-marring contact points for sensitive surfaces.' },
      { label: 'Plant Schedule Window', detail: 'Planned shutdown periods or off-shift windows to minimise operational disruption.' },
    ],
    relatedSlugs: ['machinery-installation-and-positioning', 'heavy-equipment-relocation', 'factory-and-warehouse-material-handling'],
    faqs: [
      {
        q: 'Can you assist when machinery must be moved inside an enclosed manufacturing hall?',
        a: 'We evaluate ceiling height, floor load conditions, and access doors in advance to determine suitable compact lifting equipment or exterior-to-interior transfer methods.',
      },
      {
        q: 'Do we need OEM drawings before requesting an industrial machinery moving quote?',
        a: 'OEM spec sheets are helpful, but even basic approximate dimensions, weight estimates, and site photos are enough to begin our initial project review.',
      },
    ],
    metaTitle: 'Industrial Machinery Moving Services | Kestrel Crane & Lift',
    metaDescription: 'Dedicated heavy lifting and crane support for moving industrial machinery, CNC equipment, presses, and plant assets between designated locations.',
  },
  {
    slug: 'loading-and-unloading-equipment',
    index: '03',
    title: 'Loading and Unloading Equipment',
    shortTitle: 'Loading & Unloading Equipment',
    summary:
      'Provide lifting support for loading and unloading heavy equipment.',
    heroHeadline: 'Structured Lifting Support for Heavy Transport Transfers',
    heroSubheadline:
      'Responsive crane hire for offloading heavy freight, transformers, generators, and crated machinery from flatbeds, lowboys, and transport vehicles.',
    intro:
      'When heavy equipment arrives on a flatbed or low-loader, waiting time and improper handling put both cargo and schedules at risk. We provide punctual mobile crane support configured for smooth vehicle-to-ground and ground-to-trailer transfers.',
    secondaryDetail:
      'Whether receiving high-value electrical switchgear at a substation yard or loading earthmoving attachments for onward haulage, our operators align lifting angles and spreader arrangements with transport teams.',
    image: MEDIA.equipmentLoading,
    secondaryImage: MEDIA.heroCrane,
    imageAlt: 'Mobile truck crane lifting an industrial transformer unit off a heavy-haul flatbed trailer in a paved yard',
    iconKey: 'loading-unloading',
    layoutVariant: 'asymmetric-gallery',
    typicalApplications: [
      'Offloading heavy transformers, industrial generators, and chillers from flatbed trailers',
      'Loading crated production machinery onto heavy-haul lowboys for regional dispatch',
      'Transferring modular containers, site offices, and prefabricated skids',
      'Yard staging and transloading where fixed dock cranes are unavailable',
    ],
    projectRequirements: [
      { label: 'Cargo Mass & Footprint', detail: 'Gross weight, crated dimensions, and forklift or lifting lug geometry.' },
      { label: 'Trailer Deck Height & Approach', detail: 'Vehicle orientation, turning clearance, and whether side-pull or overhead lift is required.' },
      { label: 'Set-Down Surface', detail: 'Concrete pad, timber cribbing, or secondary transport chassis specifications.' },
      { label: 'Haulier Arrival Coordination', detail: 'Confirmed transport delivery window to align crane setup before the truck arrives.' },
    ],
    relatedSlugs: ['heavy-equipment-relocation', 'factory-and-warehouse-material-handling', 'heavy-construction-material-lifting'],
    faqs: [
      {
        q: 'Can you schedule crane support for a single short-duration truck offload?',
        a: 'Yes. We routinely support single-pick and half-day loading or unloading arrangements for incoming deliveries and outgoing equipment dispatches.',
      },
      {
        q: 'How far ahead should we book loading and unloading crane support?',
        a: 'Early notice helps secure preferred equipment availability, though we encourage contacting our team directly whenever urgent freight arrival windows arise.',
      },
    ],
    metaTitle: 'Loading & Unloading Heavy Equipment | Kestrel Crane & Lift',
    metaDescription: 'Reliable crane rental and heavy lifting support for loading and unloading transformers, generators, crated freight, and heavy equipment from transport trailers.',
  },
  {
    slug: 'structural-component-installation',
    index: '04',
    title: 'Installing Structural Components',
    shortTitle: 'Structural Component Installation',
    summary:
      'Support the positioning and installation of structural elements during construction.',
    heroHeadline: 'Steady Hold & Accurate Alignment for Structural Erection',
    heroSubheadline:
      'Crane rental and lifting precision for steel girders, bridge beams, precast columns, and primary building frames.',
    intro:
      'Structural installation demands smooth hoist control, minimal load sway, and sustained positioning while ironworkers and structural crews complete bolting, welding, or grouting connections.',
    secondaryDetail:
      'We partner with steel fabricators, precast contractors, and general builders to match crane boom length, capacity at radius, and setup geometry directly to the erection sequence.',
    image: MEDIA.towerCrane,
    secondaryImage: MEDIA.constructionLift,
    imageAlt: 'Towering construction crane supporting structural steel and concrete building installation',
    iconKey: 'structural-components',
    layoutVariant: 'process-led',
    typicalApplications: [
      'Hoisting and holding primary structural steel I-beams, columns, and roof trusses',
      'Setting precast concrete wall panels, stair cores, and double-tee deck units',
      'Positioning architectural steel canopies, mezzanine frames, and catwalks',
      'Installing modular timber and hybrid mass-timber structural elements',
    ],
    projectRequirements: [
      { label: 'Erection Sequence Drawings', detail: 'Pick order, maximum member weight, and furthest installation radius from crane position.' },
      { label: 'Hook Height & Clearance', detail: 'Clearance over existing parapets, adjacent structures, or partially erected frames.' },
      { label: 'Wind & Site Exposure', detail: 'Large sail-area elements such as precast walls or long trusses require weather review.' },
      { label: 'Crew Communication Protocol', detail: 'Designated signallers and radio channels aligned between crane operator and erection crew.' },
    ],
    relatedSlugs: ['heavy-construction-material-lifting', 'infrastructure-project-lifting-support', 'machinery-installation-and-positioning'],
    faqs: [
      {
        q: 'Can you assist with multi-day structural steel erection schedules?',
        a: 'Yes. We coordinate crane allocation across multi-day or multi-week erection phases in line with steel fabrication deliveries and site crane pad access.',
      },
      {
        q: 'Do you review lift radius before recommending crane capacity for structural beams?',
        a: 'Always. A structural component weight must be evaluated alongside the exact horizontal distance and elevation height to select appropriate equipment.',
      },
    ],
    metaTitle: 'Structural Component Installation Lifting | Kestrel Crane & Lift',
    metaDescription: 'Precision crane rental services supporting structural steel beams, precast panels, roof trusses, and primary structural installation projects.',
  },
  {
    slug: 'heavy-equipment-relocation',
    index: '05',
    title: 'Relocating Heavy Equipment',
    shortTitle: 'Heavy Equipment Relocation',
    summary:
      'Assist with moving heavy equipment within industrial and commercial project environments.',
    heroHeadline: 'Coordinated Relocation of Heavy Commercial & Industrial Assets',
    heroSubheadline:
      'Structured lifting support for repositioning generators, HVAC plants, industrial tanks, and heavy site equipment across operational environments.',
    intro:
      'Relocating heavy equipment within an active commercial complex or industrial compound requires careful staging, route protection, and measured lifting between legacy pads and newly prepared bases.',
    secondaryDetail:
      'Our team assesses both the pick-up point and destination footprint—accounting for surrounding utilities, active roadways, and adjacent structures—to deliver orderly asset relocation.',
    image: MEDIA.heroCrane,
    secondaryImage: MEDIA.equipmentLoading,
    imageAlt: 'Heavy mobile crane boom and wire rope hook positioned for industrial equipment relocation',
    iconKey: 'equipment-relocation',
    layoutVariant: 'editorial-split',
    typicalApplications: [
      'Relocating rooftop HVAC chillers, air-handling units, and cooling towers',
      'Moving standby power generators, fuel storage tanks, and utility enclosures',
      'Repositioning heavy workshop equipment during commercial layout reconfigurations',
      'Shifting heavy industrial skids and site plant between project zones',
    ],
    projectRequirements: [
      { label: 'Origin & Destination Survey', detail: 'Distances, elevations, and obstructions at both removal and placement locations.' },
      { label: 'Equipment Weight Verification', detail: 'Confirmed dry/operating weight including any residual fluids or attached skids.' },
      { label: 'Site Access & Traffic Control', detail: 'Coordination with facility management for lane closures or pedestrian exclusion zones.' },
      { label: 'Anchor & Base Readiness', detail: 'Confirmation that mounting pads, curbs, or plinths are ready prior to lift day.' },
    ],
    relatedSlugs: ['industrial-machinery-moving', 'loading-and-unloading-equipment', 'machinery-installation-and-positioning'],
    faqs: [
      {
        q: 'Can you support rooftop commercial equipment replacements over occupied buildings?',
        a: 'We work closely with mechanical contractors and building managers to plan exclusion zones, setup positions, and scheduled low-occupancy lift windows.',
      },
      {
        q: 'What if the equipment has no published weight plate?',
        a: 'Our team discusses manufacturer documentation, component make/model references, and site verification steps with your project lead before finalising equipment selection.',
      },
    ],
    metaTitle: 'Heavy Equipment Relocation Services | Kestrel Crane & Lift',
    metaDescription: 'Professional crane rental for relocating heavy commercial and industrial equipment, rooftop HVAC units, generators, and plant assets.',
  },
  {
    slug: 'infrastructure-project-lifting-support',
    index: '06',
    title: 'Supporting Infrastructure Projects',
    shortTitle: 'Infrastructure Project Support',
    summary:
      'Provide crane rental and lifting support for infrastructure-related activities.',
    heroHeadline: 'High-Capacity Lifting Readiness for Civil & Infrastructure Works',
    heroSubheadline:
      'Crane rental support for bridge works, utility corridors, water treatment facilities, rail maintenance, and public civil engineering projects.',
    intro:
      'Infrastructure projects operate under strict civil tolerances, challenging terrain, and coordinated multi-contractor schedules. Reliable crane support keeps bridge segments, culverts, pipework, and utility structures moving on programme.',
    secondaryDetail:
      'We supply mobile and crawler crane solutions suited to unpaved civil approaches, viaduct staging zones, and extended multi-phase infrastructure programmes.',
    image: MEDIA.infrastructureBridge,
    secondaryImage: MEDIA.duskCta,
    imageAlt: 'Heavy lattice-boom crawler cranes hoisting concrete viaduct bridge deck segments on a civil infrastructure site',
    iconKey: 'infrastructure-support',
    layoutVariant: 'blueprint-spec',
    typicalApplications: [
      'Placing precast concrete bridge girders, culverts, and retaining wall units',
      'Lifting heavy utility chambers, pump station assemblies, and large-diameter pipework',
      'Supporting road, highway, and transport corridor structural installations',
      'Assisting civil engineering teams with piling accessories and formwork handling',
    ],
    projectRequirements: [
      { label: 'Civil Site Topography', detail: 'Ground bearing assessments, access road gradients, and crane mat requirements.' },
      { label: 'Lift Envelope & Multi-Phase Plan', detail: 'Anticipated crane relocations along the corridor and peak load requirements.' },
      { label: 'Interface Coordination', detail: 'Alignment with civil engineers, traffic management, and adjacent utility corridors.' },
      { label: 'Scheduled Possession Windows', detail: 'Night or weekend corridor closures requiring punctual mobilisation and demobilisation.' },
    ],
    relatedSlugs: ['structural-component-installation', 'heavy-construction-material-lifting', 'loading-and-unloading-equipment'],
    faqs: [
      {
        q: 'Do you support civil infrastructure sites outside metropolitan paved areas?',
        a: 'Yes. We discuss site terrain, access gradients, and surface preparation needs during project review to recommend suitable mobile or crawler crane configurations.',
      },
      {
        q: 'Can crane rental be arranged for night-shift highway or utility windows?',
        a: 'Out-of-hours and weekend lifting support can be arranged in advance to align with scheduled road closures and civil possession periods.',
      },
    ],
    metaTitle: 'Infrastructure Project Lifting Support | Kestrel Crane & Lift',
    metaDescription: 'Crane rental and heavy lifting support for civil engineering, bridge girders, utility installations, and major infrastructure projects.',
  },
  {
    slug: 'factory-and-warehouse-material-handling',
    index: '07',
    title: 'Handling Materials at Factories and Warehouses',
    shortTitle: 'Factory & Warehouse Handling',
    summary:
      'Support material handling requirements in manufacturing, factory and warehouse environments.',
    heroHeadline: 'Precision Material Handling for Active Factories & Warehouses',
    heroSubheadline:
      'Tailored lifting support for heavy crated stock, steel coils, tooling dies, racking assemblies, and bulk plant deliveries.',
    intro:
      'When warehouse forklifts reach their load limits or manufacturing bays need overhead support beyond existing gantry capacity, planned crane and lifting assistance bridges the gap safely and cleanly.',
    secondaryDetail:
      'We work inside and around live logistics hubs and factory yards, respecting aisle lanes, clean floor requirements, and tight shipping schedules.',
    image: MEDIA.warehouseHandling,
    secondaryImage: MEDIA.machineryMove,
    imageAlt: 'Heavy crated machinery being precisely lifted inside a modern high-bay factory and warehouse facility',
    iconKey: 'factory-warehouse',
    layoutVariant: 'asymmetric-gallery',
    typicalApplications: [
      'Moving heavy crated production components, dies, and steel fabrication assemblies',
      'Assisting with warehouse racking installations and mezzanine structural lifts',
      'Handling oversized freight containers and bulk industrial stock in loading yards',
      'Supporting factory maintenance lifts during tooling changes and line servicing',
    ],
    projectRequirements: [
      { label: 'Indoor vs. Yard Workspace', detail: 'Clearance under roof trusses, lighting fixtures, sprinklers, and dock canopies.' },
      { label: 'Floor & Surface Conditions', detail: 'Epoxy slab load ratings, joint protection, and non-marking pad considerations.' },
      { label: 'Operational Traffic Flow', detail: 'Separation from active forklift aisles, dispatch bays, and warehouse personnel.' },
      { label: 'Load Geometry & Packaging', detail: 'Crate strength, centre-of-mass markings, and sling attachment suitability.' },
    ],
    relatedSlugs: ['loading-and-unloading-equipment', 'industrial-machinery-moving', 'machinery-installation-and-positioning'],
    faqs: [
      {
        q: 'Can you assist warehouses that already have forklifts but face an oversized shipment?',
        a: 'Yes. Many warehouse managers call us specifically for heavy or awkwardly proportioned deliveries that exceed standard forklift capacity or reach.',
      },
      {
        q: 'How do you coordinate around active production or warehouse dispatch hours?',
        a: 'We plan lift arrival times and staged work zones with your facility supervisor so surrounding logistics activity can continue safely.',
      },
    ],
    metaTitle: 'Factory & Warehouse Material Handling | Kestrel Crane & Lift',
    metaDescription: 'Crane and heavy lifting support for factory material handling, warehouse equipment transfers, heavy crated freight, and industrial plant staging.',
  },
  {
    slug: 'machinery-installation-and-positioning',
    index: '08',
    title: 'Machinery Installation and Positioning',
    shortTitle: 'Machinery Installation & Positioning',
    summary:
      'Assist with lifting and positioning machinery during installation activities.',
    heroHeadline: 'Millimetre-Minded Hoisting for New Machinery Installation',
    heroSubheadline:
      'Controlled lifting, lowering, and final alignment support for commissioning production lines, industrial units, and heavy mechanical assemblies.',
    intro:
      'Installing new machinery is often the decisive milestone of a capital investment project. Lifting equipment into position over anchor bolts, vibration isolators, or recessed pits requires calm, incremental control.',
    secondaryDetail:
      'We work alongside OEM technicians, millwrights, and mechanical installers to lower heavy machinery cleanly onto prepared foundations without shock loading or housing contact.',
    image: MEDIA.machineryMove,
    secondaryImage: MEDIA.equipmentLoading,
    imageAlt: 'Precision rigging and crane positioning of a heavy industrial turbine onto concrete foundation bolts',
    iconKey: 'machinery-installation',
    layoutVariant: 'process-led',
    typicalApplications: [
      'Lowering new production machines onto anchor-bolted concrete foundations',
      'Positioning heavy industrial boilers, compressors, and process skids',
      'Setting rooftop mechanical plants and industrial filtration units',
      'Coordinating tandem or staged lifts for long assembly line frames',
    ],
    projectRequirements: [
      { label: 'Foundation & Bolt Layout', detail: 'Clearance around anchor bolts, leveling mounts, and recessed floor pits.' },
      { label: 'OEM Lifting Instructions', detail: 'Designated lug locations, sling angle limits, and spreader beam requirements.' },
      { label: 'Installer Coordination', detail: 'Alignment with OEM commissioning engineers and mechanical fitters on site.' },
      { label: 'Final Orientation & Access', detail: 'Confirmation of orientation angle prior to lifting so rotation is controlled.' },
    ],
    relatedSlugs: ['industrial-machinery-moving', 'heavy-equipment-relocation', 'factory-and-warehouse-material-handling'],
    faqs: [
      {
        q: 'Do you coordinate directly with OEM installation engineers on lift day?',
        a: 'Yes. Clear pre-lift communication between our lifting team, your site supervisor, and any OEM commissioning technicians is built into our workflow.',
      },
      {
        q: 'Can you assist with both offloading the new machine and positioning it onto its pad?',
        a: 'Yes. We frequently combine trailer unloading and final foundation positioning into a single coordinated lifting arrangement.',
      },
    ],
    metaTitle: 'Machinery Installation & Positioning | Kestrel Crane & Lift',
    metaDescription: 'Precision heavy lifting and crane support for machinery installation, foundation positioning, and industrial equipment commissioning.',
  },
];

export interface ProjectChallenge {
  id: string;
  index: string;
  title: string;
  problem: string;
  solution: string;
  image: string;
  imageAlt: string;
  targetSlug: string;
  aspectClass: string;
}

export const PROJECT_CHALLENGES: ProjectChallenge[] = [
  {
    id: 'oversized-construction',
    index: '01',
    title: 'Moving Oversized Construction Materials',
    problem: 'Dense precast elements, long trusses, and bundled steel cannot be staged safely with standard site plant.',
    solution: 'Matched crane reach and capacity to transfer bulk materials directly from delivery zones to active deck levels.',
    image: MEDIA.constructionLift,
    imageAlt: 'Mobile crane hoisting oversized structural steel beam onto a commercial building frame',
    targetSlug: 'heavy-construction-material-lifting',
    aspectClass: 'aspect-[16/10]',
  },
  {
    id: 'industrial-machinery',
    index: '02',
    title: 'Positioning Industrial Machinery',
    problem: 'High-value manufacturing units combine heavy mass with tight bay clearances and strict alignment tolerances.',
    solution: 'Balanced spreader rigging and controlled hoist increments coordinated closely with plant engineers.',
    image: MEDIA.machineryMove,
    imageAlt: 'Heavy rigging positioning an industrial turbine onto a concrete plant foundation',
    targetSlug: 'industrial-machinery-moving',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'heavy-equipment',
    index: '03',
    title: 'Handling Heavy Equipment',
    problem: 'Flatbed deliveries of transformers, generators, and crated assets require rapid, secure offloading on arrival.',
    solution: 'Punctual mobile crane deployment aligned with transport arrival windows and prepared set-down pads.',
    image: MEDIA.equipmentLoading,
    imageAlt: 'Truck-mounted mobile crane lifting a heavy transformer off a flatbed trailer',
    targetSlug: 'loading-and-unloading-equipment',
    aspectClass: 'aspect-[4/3]',
  },
  {
    id: 'structural-components',
    index: '04',
    title: 'Installing Structural Components',
    problem: 'Steel girders and precast columns must be held steadily at elevation while crews secure primary connections.',
    solution: 'Stable lifting configurations reviewed against erection drawings, working radius, and wind exposure.',
    image: MEDIA.towerCrane,
    imageAlt: 'Lattice tower crane rising beside a multi-storey concrete and steel structural building',
    targetSlug: 'structural-component-installation',
    aspectClass: 'aspect-[3/4]',
  },
  {
    id: 'complex-infrastructure',
    index: '05',
    title: 'Supporting Complex Infrastructure Work',
    problem: 'Civil corridors, viaducts, and utility installations demand capable lifting across varied terrain and tight closures.',
    solution: 'Structured mobilisation of crawler and mobile cranes tailored to civil ground conditions and project staging.',
    image: MEDIA.infrastructureBridge,
    imageAlt: 'Dual crawler cranes positioning concrete bridge viaduct deck sections in pine forest terrain',
    targetSlug: 'infrastructure-project-lifting-support',
    aspectClass: 'aspect-[16/9]',
  },
];

export interface EquipmentHotspot {
  id: string;
  x: number; // percentage
  y: number; // percentage
  label: string;
  note: string;
}

export interface EquipmentCategory {
  id: string;
  name: string;
  shortName: string;
  silhouetteKey: 'mobile' | 'crawler' | 'tower' | 'heavy-rigging' | 'industrial' | 'site-support';
  summary: string;
  idealFor: string;
  image: string;
  imageAlt: string;
  specs: { label: string; value: string }[];
  hotspots: EquipmentHotspot[];
}

export const EQUIPMENT_CATEGORIES: EquipmentCategory[] = [
  {
    id: 'mobile-crane-rental',
    name: 'Mobile Crane Rental',
    shortName: 'Mobile Cranes',
    silhouetteKey: 'mobile',
    summary:
      'Road-ready telescopic mobile cranes suited for rapid jobsite arrival, flexible outrigger staging, and versatile commercial or industrial lifts.',
    idealFor: 'Commercial construction, rooftop HVAC lifts, equipment offloading, and short-to-medium duration project hires.',
    image: MEDIA.equipmentLoading,
    imageAlt: 'Mobile crane with extended hydraulic boom and outriggers lifting a heavy unit in an industrial yard',
    specs: [
      { label: 'Capacity Class', value: 'Matched to project load & radius [Confirm fleet range]' },
      { label: 'Boom Type', value: 'Hydraulic telescopic boom with optional fly jib' },
      { label: 'Site Setup', value: 'Outrigger pad distribution reviewed per ground surface' },
      { label: 'Hire Arrangement', value: 'Single-lift, daily, or multi-phase project scheduling' },
    ],
    hotspots: [
      { id: 'boom', x: 64, y: 26, label: 'Telescopic Boom Reach', note: 'Configurable extension matched to required lift elevation and working radius.' },
      { id: 'rigging', x: 42, y: 42, label: 'Spreader & Rigging Geometry', note: 'Balanced sling angles protect heavy machinery casings during vertical transfer.' },
      { id: 'outrigger', x: 82, y: 74, label: 'Outrigger Load Bearing', note: 'Timber or steel spreader pads distribute ground pressure across paved or compacted yards.' },
    ],
  },
  {
    id: 'crawler-crane-solutions',
    name: 'Crawler Crane Solutions',
    shortName: 'Crawler Cranes',
    silhouetteKey: 'crawler',
    summary:
      'Tracked lattice and telescopic crawler cranes engineered for sustained heavy lifting, civil infrastructure corridors, and unpaved jobsite terrain.',
    idealFor: 'Bridge girder placement, civil viaducts, long-term structural erection, and heavy foundation work.',
    image: MEDIA.infrastructureBridge,
    imageAlt: 'Lattice boom crawler cranes operating on a concrete bridge infrastructure viaduct',
    specs: [
      { label: 'Undercarriage', value: 'Tracked chassis for distributed ground bearing pressure' },
      { label: 'Boom Configuration', value: 'Lattice or heavy-duty boom [Confirmed per lift plan]' },
      { label: 'Mobility On-Site', value: 'Capable of controlled site travel along prepared crane mats' },
      { label: 'Project Duration', value: 'Suited for multi-week and civil infrastructure phases' },
    ],
    hotspots: [
      { id: 'lattice', x: 74, y: 28, label: 'Lattice Boom Envelope', note: 'High structural rigidity for heavy civil segments and extended horizontal reach.' },
      { id: 'tracks', x: 70, y: 74, label: 'Tracked Stability Base', note: 'Wide track footprint suited to prepared civil decks and unpaved corridors.' },
      { id: 'tandem', x: 52, y: 56, label: 'Coordinated Civil Placement', note: 'Structured positioning for precast deck segments and heavy bridge assemblies.' },
    ],
  },
  {
    id: 'tower-crane-support',
    name: 'Tower Crane Support',
    shortName: 'Tower Crane Support',
    silhouetteKey: 'tower',
    summary:
      'Vertical lifting solutions and ancillary crane support for multi-storey structural builds, confined urban plots, and tower crane assembly or dismantling.',
    idealFor: 'Multi-storey commercial builds, high-rise structural cores, and restricted footprint urban jobsites.',
    image: MEDIA.towerCrane,
    imageAlt: 'Tall steel lattice tower crane rising beside a multi-storey concrete structure',
    specs: [
      { label: 'Application Scope', value: 'Vertical site lifting & mobile support for erection/dismantling' },
      { label: 'Footprint Profile', value: 'Compact mast base suited to tight urban structural plots' },
      { label: 'Tie-In & Clearance', value: 'Coordinated with structural engineer and site layout plans' },
      { label: 'Availability', value: 'Project-specific scheduling [Enquire for project specs]' },
    ],
    hotspots: [
      { id: 'jib', x: 54, y: 18, label: 'Counter-Jib & Slewing Sweep', note: 'Clearance verified against neighbouring buildings and site hoist zones.' },
      { id: 'tiein', x: 56, y: 40, label: 'Structural Mast Tie-In', note: 'Bracing integrated with the primary building frame for elevated stability.' },
      { id: 'base', x: 48, y: 82, label: 'Mast Foundation Anchor', note: 'Engineered base interface coordinated with site civil works.' },
    ],
  },
  {
    id: 'heavy-lifting-equipment',
    name: 'Heavy Lifting Equipment',
    shortName: 'Heavy Lifting Gear',
    silhouetteKey: 'heavy-rigging',
    summary:
      'Specialised heavy rigging assemblies, spreader beams, multi-leg wire slings, and heavy-capacity cranes configured for high-mass, asymmetric loads.',
    idealFor: 'Power transformers, industrial pressure vessels, precast structural elements, and specialised lifts.',
    image: MEDIA.heroCrane,
    imageAlt: 'Close-up of heavy crane hook block, multi-part steel wire ropes, and hydraulic boom head',
    specs: [
      { label: 'Hook & Block Reevings', value: 'Multi-part wire rope reeving matched to load mass' },
      { label: 'Rigging Accessories', value: 'Spreader bars, shackles, and certified lifting slings' },
      { label: 'Load Review', value: 'Centre-of-gravity & lifting-point check prior to mobilisation' },
      { label: 'Configuration', value: 'Tailored per confirmed engineering drawings' },
    ],
    hotspots: [
      { id: 'sheaves', x: 40, y: 26, label: 'Boom Head Sheave Assembly', note: 'Multi-part line reeving balances hoisting speed and lifting torque.' },
      { id: 'hook', x: 35, y: 68, label: 'Heavy-Duty Hook Block', note: 'Forged swivel hook with safety latch inspected prior to every lift.' },
      { id: 'boom-body', x: 74, y: 52, label: 'High-Tensile Steel Boom', note: 'Reinforced boom sections engineered for demanding industrial cycles.' },
    ],
  },
  {
    id: 'industrial-lifting-solutions',
    name: 'Industrial Lifting Solutions',
    shortName: 'Industrial Solutions',
    silhouetteKey: 'industrial',
    summary:
      'Compact and controlled lifting arrangements for factories, production halls, turbine rooms, and active industrial manufacturing facilities.',
    idealFor: 'Indoor machinery positioning, factory retooling, plant maintenance shutdowns, and confined bay lifts.',
    image: MEDIA.machineryMove,
    imageAlt: 'Compact industrial crane lifting heavy machinery inside an enclosed factory bay',
    specs: [
      { label: 'Operating Environment', value: 'Manufacturing bays, enclosed plants, and industrial yards' },
      { label: 'Clearance Management', value: 'Low-headroom boom planning beneath roof trusses' },
      { label: 'Floor Protection', value: 'Load-spreading mats and clean-floor staging protocols' },
      { label: 'Coordination', value: 'Aligned with plant maintenance & OEM installation teams' },
    ],
    hotspots: [
      { id: 'overhead', x: 64, y: 22, label: 'Truss Headroom Awareness', note: 'Boom elevation monitored continuously beneath overhead factory steelwork.' },
      { id: 'slings', x: 46, y: 42, label: 'Balanced Sling Cradle', note: 'Spreader beam arrangement eliminates inward crushing force on machine housings.' },
      { id: 'foundation', x: 44, y: 78, label: 'Foundation Pin Alignment', note: 'Slow-speed lowering onto prepared anchor bolts and concrete plinths.' },
    ],
  },
  {
    id: 'construction-site-crane-support',
    name: 'Construction Site Crane Support',
    shortName: 'Site Crane Support',
    silhouetteKey: 'site-support',
    summary:
      'End-to-end jobsite crane rental aligned with steel erection, concrete pours, material staging, and multi-trade construction milestones.',
    idealFor: 'General contractors, structural steel erectors, precast installers, and commercial developers.',
    image: MEDIA.constructionLift,
    imageAlt: 'All-terrain crane supporting structural steel installation across an active commercial building site',
    specs: [
      { label: 'Jobsite Integration', value: 'Coordinated with site superintendent and trade schedules' },
      { label: 'Lifting Scope', value: 'Structural steel, precast concrete, formwork, and rooftop plant' },
      { label: 'Access Planning', value: 'Site entry, setup pads, and swing-radius review' },
      { label: 'Support Model', value: 'Flexible call-off or multi-phase project hire' },
    ],
    hotspots: [
      { id: 'beam', x: 38, y: 32, label: 'Tagline Controlled Swing', note: 'Ground crew taglines guide structural steel beams smoothly into alignment.' },
      { id: 'counterweight', x: 77, y: 66, label: 'Counterweight Configuration', note: 'Ballast tailored to reach and load mass without excess transport weight.' },
      { id: 'deck', x: 24, y: 58, label: 'Receiving Crew Readiness', note: 'Coordinated signallers guide final placement at elevated structural decks.' },
    ],
  },
];

export interface IndustryItem {
  id: string;
  index: string;
  name: string;
  intro: string;
  applications: string[];
  image: string;
  imageAlt: string;
  relatedServiceSlugs: string[];
}

export const INDUSTRIES: IndustryItem[] = [
  {
    id: 'construction-real-estate',
    index: '01',
    name: 'Construction and Real Estate Development',
    intro:
      'Supporting commercial builders, residential developers, and structural contractors with dependable lifting from foundation staging through rooftop mechanical completion.',
    applications: [
      'Structural steel beam and roof truss hoisting',
      'Precast wall panel and stair core placement',
      'Bulk material movement to upper construction decks',
    ],
    image: MEDIA.constructionLift,
    imageAlt: 'Mobile crane hoisting a steel beam on a commercial real estate development site',
    relatedServiceSlugs: ['heavy-construction-material-lifting', 'structural-component-installation'],
  },
  {
    id: 'infrastructure-civil',
    index: '02',
    name: 'Infrastructure and Civil Engineering',
    intro:
      'Delivering heavy lifting readiness for bridge works, transport corridors, utility upgrades, and public civil engineering programmes across varied terrain.',
    applications: [
      'Bridge deck segment and precast girder lifts',
      'Utility vault, culvert, and heavy pipe installation',
      'Civil formwork and pump-station assembly handling',
    ],
    image: MEDIA.infrastructureBridge,
    imageAlt: 'Heavy crawler cranes installing concrete viaduct segments on a civil engineering project',
    relatedServiceSlugs: ['infrastructure-project-lifting-support', 'structural-component-installation'],
  },
  {
    id: 'industrial-manufacturing',
    index: '03',
    name: 'Industrial Manufacturing',
    intro:
      'Working alongside plant managers and engineering teams to move, extract, and install heavy production machinery with minimal operational disruption.',
    applications: [
      'CNC centre, press, and turbine relocation',
      'Planned maintenance shutdown lifting support',
      'Heavy die, vessel, and production module handling',
    ],
    image: MEDIA.machineryMove,
    imageAlt: 'Industrial crane moving heavy turbine equipment inside a manufacturing plant',
    relatedServiceSlugs: ['industrial-machinery-moving', 'machinery-installation-and-positioning'],
  },
  {
    id: 'warehousing-logistics',
    index: '04',
    name: 'Warehousing and Logistics',
    intro:
      'Providing flexible crane hire for distribution centres, freight yards, and storage facilities handling oversized cargo beyond standard forklift capacity.',
    applications: [
      'Heavy crated freight offloading and trailer loading',
      'Industrial racking and mezzanine material lifts',
      'Yard transloading for transformers and steel stock',
    ],
    image: MEDIA.warehouseHandling,
    imageAlt: 'Heavy crated cargo being lifted inside a high-bay logistics warehouse',
    relatedServiceSlugs: ['factory-and-warehouse-material-handling', 'loading-and-unloading-equipment'],
  },
  {
    id: 'commercial-developments',
    index: '05',
    name: 'Commercial Developments',
    intro:
      'Coordinated crane rental for retail complexes, office campuses, hospitals, and mixed-use buildings where tight urban boundaries demand careful planning.',
    applications: [
      'Rooftop HVAC chiller and air-handler lifts',
      'Architectural glazing and steel canopy placement',
      'Standby generator and electrical plant positioning',
    ],
    image: MEDIA.towerCrane,
    imageAlt: 'Tower crane positioned beside a multi-storey commercial building under construction',
    relatedServiceSlugs: ['heavy-equipment-relocation', 'heavy-construction-material-lifting'],
  },
  {
    id: 'machinery-installation-projects',
    index: '06',
    name: 'Machinery Installation Projects',
    intro:
      'Focused hoisting and precision lowering support for OEM installers, mechanical contractors, and capital-expansion teams commissioning new plant equipment.',
    applications: [
      'Anchor-bolt alignment and foundation lowering',
      'Combined flatbed offload and final pad positioning',
      'Multi-component production line assembly lifts',
    ],
    image: MEDIA.equipmentLoading,
    imageAlt: 'Mobile crane lifting an industrial electrical unit for installation and positioning',
    relatedServiceSlugs: ['machinery-installation-and-positioning', 'loading-and-unloading-equipment'],
  },
];

export interface WorkflowStep {
  number: string;
  title: string;
  description: string;
  deliverable: string;
}

export const WORKFLOW_STEPS: WorkflowStep[] = [
  {
    number: '01',
    title: 'Understand the Requirement',
    description: 'Discuss the project location, lifting needs and equipment requirements.',
    deliverable: 'Initial project brief & lift scope summary',
  },
  {
    number: '02',
    title: 'Review Project Details',
    description: 'Understand the load, site conditions and operational requirements.',
    deliverable: 'Access, radius & ground condition check',
  },
  {
    number: '03',
    title: 'Discuss the Suitable Solution',
    description: 'Identify the appropriate equipment and rental arrangement based on the project information.',
    deliverable: 'Tailored crane recommendation & schedule',
  },
  {
    number: '04',
    title: 'Coordinate the Operation',
    description: 'Coordinate the lifting arrangement with the relevant project team.',
    deliverable: 'Arrival timing, setup zone & site crew alignment',
  },
  {
    number: '05',
    title: 'Complete the Lifting Activity',
    description: 'Carry out the agreed lifting activity in accordance with applicable operational and safety procedures.',
    deliverable: 'Controlled execution & orderly site sign-off',
  },
];

export interface PortfolioProject {
  slug: string;
  title: string;
  category: string;
  environment: string;
  equipmentFocus: string;
  summary: string;
  challenge: string;
  approach: string;
  operationalConsiderations: string[];
  relatedServiceSlug: string;
  image: string;
  imageAlt: string;
  gridSpan: string;
}

export const PROJECT_CATEGORIES = [
  'All Projects',
  'Construction Material Lifting',
  'Industrial Machinery Movement',
  'Structural Installation',
  'Heavy Equipment Relocation',
  'Warehouse Equipment Handling',
  'Infrastructure Project Support',
] as const;

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    slug: 'commercial-steel-girder-hoist',
    title: 'Commercial Frame Structural Girder Placement',
    category: 'Structural Installation',
    environment: 'Multi-Storey Commercial Construction Site',
    equipmentFocus: 'All-Terrain Mobile Crane with Spreader Rigging',
    summary:
      'Coordinated hoisting and steady holding of primary structural steel I-beams onto an elevated concrete-and-steel commercial frame.',
    challenge:
      'Active multi-trade jobsite with limited staging space along the eastern approach required punctual truck-to-hook hoisting without double-handling steel deliveries.',
    approach:
      'Established a compacted outrigger pad zone adjacent to the concrete core, sequenced trailer arrivals directly beneath the boom envelope, and aligned ground tagline crews with upper-deck steel fixers.',
    operationalConsiderations: [
      'Verified horizontal working radius to far-side column seats prior to setup',
      'Sequenced steel delivery trucks to avoid jobsite access congestion',
      'Maintained clear overhead swing corridors away from active ground trades',
    ],
    relatedServiceSlug: 'structural-component-installation',
    image: MEDIA.constructionLift,
    imageAlt: 'All-terrain crane hoisting a primary steel I-beam onto a commercial building structure',
    gridSpan: 'lg:col-span-7',
  },
  {
    slug: 'plant-turbine-foundation-positioning',
    title: 'Manufacturing Plant Turbine Positioning',
    category: 'Industrial Machinery Movement',
    environment: 'Enclosed Heavy Manufacturing Facility',
    equipmentFocus: 'Compact Tracked Industrial Crane & Spreader Beam',
    summary:
      'Controlled indoor lifting and foundation alignment of a heavy steel industrial turbine housing inside an operational production hall.',
    challenge:
      'Overhead roof trusses and adjacent machine lines restricted boom angles while anchor-bolt tolerances demanded slow, vertical lowering without load swing.',
    approach:
      'Configured a balanced spreader-beam and multi-sling cradle to distribute lifting forces evenly across designated lugs, executing incremental lowering under direct guidance from installation technicians.',
    operationalConsiderations: [
      'Mapped overhead structural truss clearances across the entire swing path',
      'Protected adjacent production aisles with defined operational barriers',
      'Aligned final orientation with foundation bolt pins prior to set-down',
    ],
    relatedServiceSlug: 'industrial-machinery-moving',
    image: MEDIA.machineryMove,
    imageAlt: 'Industrial crane and spreader beam lowering a heavy steel turbine onto a concrete plant plinth',
    gridSpan: 'lg:col-span-5',
  },
  {
    slug: 'viaduct-bridge-deck-segment-lifting',
    title: 'Elevated Viaduct Bridge Segment Installation',
    category: 'Infrastructure Project Support',
    environment: 'Civil Highway Corridor & Forested Terrain',
    equipmentFocus: 'Lattice-Boom Crawler Crane Configuration',
    summary:
      'Sustained crawler crane lifting support for positioning precast concrete bridge deck segments across elevated civil piers.',
    challenge:
      'Elevated concrete viaduct geometry and steep surrounding terrain required high-stability tracked lifting setups coordinated across sequential pier spans.',
    approach:
      'Mobilised lattice-boom crawler cranes positioned along prepared structural decks, coordinating balanced multi-point rigging with civil erection teams for controlled segment placement.',
    operationalConsiderations: [
      'Reviewed deck bearing distribution and tracked mat placement with civil engineers',
      'Coordinated dual-point lifting lines to maintain level deck orientation',
      'Aligned lift windows with morning wind-speed checks across the valley corridor',
    ],
    relatedServiceSlug: 'infrastructure-project-lifting-support',
    image: MEDIA.infrastructureBridge,
    imageAlt: 'Crawler cranes positioning concrete viaduct bridge deck segments across concrete piers',
    gridSpan: 'lg:col-span-5',
  },
  {
    slug: 'substation-transformer-yard-offload',
    title: 'Industrial Transformer Flatbed Offload & Staging',
    category: 'Heavy Equipment Relocation',
    environment: 'Paved Industrial Utility & Logistics Yard',
    equipmentFocus: 'Mobile Truck Crane with Heavy Spreader Bar',
    summary:
      'Direct vehicle-to-pad offloading and positioning of a heavy electrical transformer unit from a low-loader transport trailer.',
    challenge:
      'High concentrated cargo mass and delicate external radiator fins required strictly vertical sling geometry and stable outrigger cribbing across an existing asphalt yard.',
    approach:
      'Deployed timber outrigger cribbing pads to spread ground bearing loads and utilised an overhead yellow spreader bar to keep four-point rigging vertical and clear of transformer casings.',
    operationalConsiderations: [
      'Confirmed transformer lifting lug ratings and dry transport mass before lift',
      'Protected yard pavement with heavy timber outrigger load-spreading mats',
      'Coordinated haulage truck positioning for minimal boom swing radius',
    ],
    relatedServiceSlug: 'loading-and-unloading-equipment',
    image: MEDIA.equipmentLoading,
    imageAlt: 'Mobile truck crane lifting an industrial transformer off a heavy flatbed trailer',
    gridSpan: 'lg:col-span-7',
  },
  {
    slug: 'high-bay-warehouse-crated-asset-handling',
    title: 'High-Bay Warehouse Crated Machinery Transfer',
    category: 'Warehouse Equipment Handling',
    environment: 'Active Industrial Manufacturing & Storage Hub',
    equipmentFocus: 'Precision Overhead & Rigging Material Handling Support',
    summary:
      'Measured transfer and staging of heavy timber-crated production components through an active high-bay industrial facility.',
    challenge:
      'Heavy crated assemblies exceeded standard warehouse forklift limits and required clean movement past operational CNC workstations.',
    approach:
      'Coordinated dedicated floor marshals, balanced four-point sling rigging, and staged aisle clearance to transfer crates directly to designated installation bays.',
    operationalConsiderations: [
      'Verified crate structural integrity and centre-of-gravity markings before hoisting',
      'Cleared designated transit corridors and paused adjacent aisle traffic during transfer',
      'Coordinated receiving inspection immediately upon set-down',
    ],
    relatedServiceSlug: 'factory-and-warehouse-material-handling',
    image: MEDIA.warehouseHandling,
    imageAlt: 'Heavy crated machinery lifted cleanly along a wide concrete warehouse aisle',
    gridSpan: 'lg:col-span-6',
  },
  {
    slug: 'multi-storey-construction-core-material-supply',
    title: 'Multi-Storey Structural Core Material Lifting',
    category: 'Construction Material Lifting',
    environment: 'Urban Multi-Storey Concrete Development',
    equipmentFocus: 'Tower Crane Support & Vertical Site Lifting',
    summary:
      'Continuous vertical lifting of formwork tables, reinforcing steel bundles, and structural components for a multi-storey concrete frame.',
    challenge:
      'Confined urban plot boundaries left minimal ground laydown area, requiring disciplined vertical hook cycles aligned with concrete pour schedules.',
    approach:
      'Planned mast tie-in clearances alongside the structural core and coordinated scheduled delivery slots to move heavy building materials straight from street staging to upper slabs.',
    operationalConsiderations: [
      'Maintained strict load-path exclusion zones over perimeter walkways',
      'Coordinated crane swing clearances with adjacent urban rooflines',
      'Aligned daily lifting priorities with site superintendent schedules',
    ],
    relatedServiceSlug: 'heavy-construction-material-lifting',
    image: MEDIA.towerCrane,
    imageAlt: 'Steel lattice tower crane beside a multi-storey structural concrete building',
    gridSpan: 'lg:col-span-6',
  },
];

export const WHY_CHOOSE_PILLARS = [
  {
    index: '01',
    title: 'Project-Focused Service',
    description:
      'Every rental arrangement starts with your load characteristics, site boundaries, and project schedule—not a one-size-fits-all dispatch.',
  },
  {
    index: '02',
    title: 'Multiple Lifting Applications',
    description:
      'One reliable lifting partner across structural steel erection, heavy construction materials, industrial plant transfers, and warehouse handling.',
  },
  {
    index: '03',
    title: 'Industrial and Construction Support',
    description:
      'Operational familiarity with both active commercial construction sites and controlled manufacturing or logistics environments.',
  },
  {
    index: '04',
    title: 'Professional Coordination',
    description:
      'Structured pre-lift alignment with site superintendents, transport hauliers, OEM installers, and civil engineering teams.',
  },
  {
    index: '05',
    title: 'Clear Communication',
    description:
      'Straightforward equipment discussions, transparent scheduling expectations, and a responsive single point of project contact.',
  },
  {
    index: '06',
    title: 'Responsible Operational Practices',
    description:
      'Measured attention to load verification, ground bearing preparation, rigging suitability, and applicable site safety requirements.',
  },
];

export const SAFETY_PRINCIPLES = [
  {
    index: '01',
    title: 'Understanding Load Requirements',
    description:
      'Reviewing verified load mass, overall dimensions, centre-of-gravity notes, and designated lifting points before recommending equipment.',
  },
  {
    index: '02',
    title: 'Considering Site Conditions',
    description:
      'Assessing vehicle access, ground bearing stability, overhead power lines, nearby structures, and prevailing weather exposure.',
  },
  {
    index: '03',
    title: 'Selecting Appropriate Lifting Equipment',
    description:
      'Matching crane capacity, boom reach, rigging hardware, and outrigger pad distribution to the real working envelope of the lift.',
  },
  {
    index: '04',
    title: 'Planning Lifting Activities',
    description:
      'Establishing clear pick-up positions, swing paths, exclusion zones, and set-down preparation before hoisting begins.',
  },
  {
    index: '05',
    title: 'Coordinating with Site Teams',
    description:
      'Confirming roles, communication signals, delivery staging, and receiving crew readiness with on-site project leadership.',
  },
  {
    index: '06',
    title: 'Following Applicable Safety Requirements',
    description:
      'Conducting every lifting operation responsibly in alignment with site-specific rules and applicable operational safety procedures.',
  },
];

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
  projectType: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      'Their pre-lift review caught an overhead clearance constraint in our receiving yard before the transformer arrived. Setup was calm, communication with our electrical crew was clear, and the offload stayed right on schedule.',
    author: 'Martin Halvorsen',
    role: 'Senior Project Manager',
    company: 'Alder & Ridge Commercial Builders (Authorised Partner)',
    projectType: 'Heavy Equipment Offloading & Commercial Site Support',
  },
  {
    id: 't2',
    quote:
      'Relocating production presses inside an active manufacturing bay leaves no margin for guesswork. Kestrel coordinated closely with our plant engineers on rigging angles and floor protection from the first walkthrough to final bolt-down.',
    author: 'Elena Castellanos',
    role: 'Plant Operations Director',
    company: 'Northwind Precision Fabrication (Authorised Partner)',
    projectType: 'Industrial Machinery Moving & Positioning',
  },
  {
    id: 't3',
    quote:
      'When we schedule structural steel deliveries across tight urban footprints, we need crane support that arrives prepared and listens to the erection crew. Their operators maintained steady control throughout every phase.',
    author: 'David Okonkwo',
    role: 'Structural Site Superintendent',
    company: 'Cairn Civil & Structural Contracting (Authorised Partner)',
    projectType: 'Structural Component Installation',
  },
];

export interface FaqItem {
  category: 'Services' | 'Planning & Quotes' | 'Industrial & Site';
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    category: 'Services',
    question: 'What types of crane rental services do you offer?',
    answer:
      'We provide project-focused crane rental and heavy lifting support across eight core areas: lifting heavy construction materials, moving industrial machinery, loading and unloading equipment, installing structural components, relocating heavy equipment, supporting infrastructure projects, handling factory and warehouse materials, and positioning machinery during installation.',
  },
  {
    category: 'Services',
    question: 'Can you support heavy construction material lifting?',
    answer:
      'Yes. We regularly assist commercial builders and site contractors with hoisting precast concrete panels, structural steel bundles, timber roof trusses, formwork tables, and bulk construction materials from staging areas to upper levels.',
  },
  {
    category: 'Industrial & Site',
    question: 'Do you provide industrial machinery moving services?',
    answer:
      'Yes. Our team supports industrial plants and manufacturing facilities with lifting and moving heavy machinery such as presses, CNC units, compressors, and turbines between designated bays, yards, or installation pads.',
  },
  {
    category: 'Services',
    question: 'Can you assist with loading and unloading heavy equipment?',
    answer:
      'Yes. We arrange punctual mobile crane support to offload heavy machinery, generators, transformers, and crated cargo from flatbed trailers or load equipment securely onto transport vehicles.',
  },
  {
    category: 'Services',
    question: 'Do you support structural component installation?',
    answer:
      'Yes. We support structural erection teams with hoisting and steady positioning of steel girders, columns, trusses, precast wall panels, and modular structural elements in alignment with erection schedules.',
  },
  {
    category: 'Industrial & Site',
    question: 'Can you help relocate heavy machinery?',
    answer:
      'Yes. We assist commercial and industrial project teams with relocating heavy equipment—including rooftop HVAC plants, standby generators, storage vessels, and workshop units—within or across project sites.',
  },
  {
    category: 'Planning & Quotes',
    question: 'What information is needed to request a crane rental quote?',
    answer:
      'Sharing your project location, approximate load weight and dimensions, lifting height and horizontal reach, site access details, and expected rental date allows our team to review the requirement and recommend a suitable arrangement. Site photos or drawings are welcome.',
  },
  {
    category: 'Planning & Quotes',
    question: 'How can I enquire about equipment availability?',
    answer:
      'You can submit your project details through our Request a Quote page or contact our project desk directly by phone or email to discuss scheduling and equipment suitability for your target dates.',
  },
  {
    category: 'Industrial & Site',
    question: 'Do you support factory and warehouse lifting requirements?',
    answer:
      'Yes. We provide lifting assistance for factories and warehouses dealing with heavy crated shipments, tooling dies, racking components, or machinery moves that exceed standard forklift or overhead gantry limits.',
  },
  {
    category: 'Planning & Quotes',
    question: 'Can I discuss a specialised lifting requirement with your team?',
    answer:
      'Certainly. If your project involves tight clearances, asymmetric machinery loads, multi-phase civil staging, or out-of-hours lift windows, reach out to our team to talk through the details and review practical lifting options.',
  },
];

export interface InsightArticle {
  slug: string;
  title: string;
  category: string;
  readTime: string;
  publishedLabel: string;
  excerpt: string;
  image: string;
  imageAlt: string;
  sections: { heading: string; body: string }[];
  relatedServiceSlug: string;
}

export const INSIGHT_ARTICLES: InsightArticle[] = [
  {
    slug: 'essential-information-before-requesting-crane-rental-quote',
    title: 'Five Project Details That Make Crane Selection Faster and More Accurate',
    category: 'Lift Planning',
    readTime: '4 min read',
    publishedLabel: 'Engineering Guide',
    excerpt:
      'Why sharing load weight alone is rarely enough—and how radius, ground conditions, and access paths shape crane selection.',
    image: MEDIA.heroCrane,
    imageAlt: 'Heavy mobile crane boom and wire rope rigging prepared for lift planning review',
    relatedServiceSlug: 'heavy-construction-material-lifting',
    sections: [
      {
        heading: '1. Load Mass Alongside Working Radius',
        body: 'A crane capacity chart changes significantly as horizontal distance increases. Providing both the gross weight of the heaviest item and the approximate distance from where the crane can park to the final placement point allows planners to determine the right capacity class immediately.',
      },
      {
        heading: '2. Vertical Elevation and Obstructions',
        body: 'Parapet walls, adjacent buildings, trees, and overhead service lines directly dictate boom angle and fly-jib requirements. Including a quick smartphone photo of the approach and roofline often resolves clearance questions during the first call.',
      },
      {
        heading: '3. Ground Bearing and Outrigger Footprint',
        body: 'Paved yards, compacted gravel, underground utility vaults, and soft verge areas each require different pad distribution strategies. Flagging surface conditions early ensures appropriate spreader mats arrive with the crane.',
      },
      {
        heading: '4. Transport Arrival and Staging Windows',
        body: 'Synchronising flatbed delivery timing with crane setup prevents idle stand-by time and keeps narrow site access roads open for other trades.',
      },
    ],
  },
  {
    slug: 'preparing-factory-bays-for-heavy-machinery-installation',
    title: 'Preparing a Manufacturing Bay for Heavy Machinery Positioning',
    category: 'Industrial Rigging',
    readTime: '5 min read',
    publishedLabel: 'Plant Operations',
    excerpt:
      'A practical pre-lift walkthrough covering door clearances, anchor-bolt readiness, spreader beams, and plant team coordination.',
    image: MEDIA.machineryMove,
    imageAlt: 'Industrial crane lowering a heavy steel turbine inside a manufacturing bay',
    relatedServiceSlug: 'machinery-installation-and-positioning',
    sections: [
      {
        heading: 'Verify Doorway and Truss Clearances Early',
        body: 'Before delivery day, measure both the clear aperture of plant access doors and the lowest overhead obstruction—such as sprinkler runs, busbars, or crane rails—along the intended transfer route.',
      },
      {
        heading: 'Protect Sensitive Housings with Proper Rigging',
        body: 'Many modern industrial machines have sheet-metal enclosures or exposed manifolds above their centre of gravity. Using an appropriately sized spreader bar keeps slings vertical and prevents inward compression damage.',
      },
      {
        heading: 'Confirm Foundation Readiness Before Lift Day',
        body: 'Anchor bolts, grout pockets, and leveling pads should be inspected and cleared before the crane is rigged so the machinery can transition smoothly from hook to final mounting position.',
      },
    ],
  },
  {
    slug: 'coordinating-structural-steel-lifts-on-active-jobsites',
    title: 'Coordinating Structural Steel Lifts Without Disrupting Active Site Trades',
    category: 'Construction Lifting',
    readTime: '4 min read',
    publishedLabel: 'Site Coordination',
    excerpt:
      'Practical staging habits that help general contractors align crane setup, delivery trailers, and ironworker teams on busy sites.',
    image: MEDIA.constructionLift,
    imageAlt: 'All-terrain crane lifting a structural steel beam over a concrete frame',
    relatedServiceSlug: 'structural-component-installation',
    sections: [
      {
        heading: 'Sequence Deliveries to Match the Erection Order',
        body: 'Loading trailers in reverse pick order enables direct truck-to-frame hoisting. This reduces double handling, preserves limited site laydown space, and keeps crane cycles steady.',
      },
      {
        heading: 'Establish Clear Exclusion Zones Below the Swing Path',
        body: 'Briefing all adjacent trade supervisors during the morning toolbox talk prevents personnel from walking beneath suspended structural members and keeps communication focused on designated signallers.',
      },
      {
        heading: 'Account for Sail Area and Wind Exposure',
        body: 'Long roof trusses and large precast facade panels respond differently to gusts than compact steel beams. Building weather check-ins into the erection schedule protects both crew safety and structural alignment.',
      },
    ],
  },
  {
    slug: 'mobile-vs-crawler-cranes-for-civil-infrastructure-works',
    title: 'Evaluating Mobile vs. Crawler Cranes for Civil Infrastructure Corridors',
    category: 'Equipment Strategy',
    readTime: '5 min read',
    publishedLabel: 'Infrastructure Brief',
    excerpt:
      'How site terrain, mobilisation frequency, and sustained load cycles guide equipment choice on bridge and utility projects.',
    image: MEDIA.infrastructureBridge,
    imageAlt: 'Crawler cranes operating along a civil bridge viaduct corridor',
    relatedServiceSlug: 'infrastructure-project-lifting-support',
    sections: [
      {
        heading: 'When Road-Ready Mobile Cranes Make Sense',
        body: 'For scattered utility vaults, short-window night closures, or multi-site civil maintenance, mobile cranes travel efficiently on public roads and deploy rapidly with minimal assembly.',
      },
      {
        heading: 'When Tracked Crawler Cranes Excel',
        body: 'When a project involves sustained heavy precast lifts, unpaved riverbanks, or bridge corridors requiring controlled travel along crane mats, crawler cranes offer stable tracked weight distribution and high structural boom capacity.',
      },
      {
        heading: 'Reviewing Ground Preparation Together',
        body: 'Discussing access gradients, crane mat layout, and lift sequencing with your lifting provider during tender or pre-construction planning prevents costly equipment swaps once civil works begin.',
      },
    ],
  },
];
