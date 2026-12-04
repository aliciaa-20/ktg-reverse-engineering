// PC builder parts. `chips` are the specs shown on each card; the other fields drive the compatibility checks.
// watts = power draw. Specs not shown on the cards (cooler capacity, case limits) are our own sensible values.

export const steps = [
  {
    id: 'cpu',
    label: 'Processor',
    parts: [
      { id: 'v5-8600', brand: 'Vertex', name: 'Vertex V5 8600', chips: ['8 cores', 'Socket V7', '65 W'], price: 18900, socket: 'V7', watts: 65 },
      { id: 'v9-9900x', brand: 'Vertex', name: 'Vertex V9 9900X', chips: ['12 cores', 'Socket V7', '140 W', 'Unlocked'], price: 44900, socket: 'V7', watts: 140 },
      { id: 'c5-14500', brand: 'Corex', name: 'Corex C5 14500', chips: ['14 cores', 'Socket C17', '80 W'], price: 21900, socket: 'C17', watts: 80 },
      { id: 'c9-14900k', brand: 'Corex', name: 'Corex C9 14900K', chips: ['24 cores', 'Socket C17', '180 W', 'Unlocked'], price: 52900, socket: 'C17', watts: 180 },
    ],
  },
  {
    id: 'board',
    label: 'Motherboard',
    parts: [
      { id: 'v650-micro', brand: 'Vertex', name: 'Vertex V650 Micro', chips: ['Socket V7', 'DDR5', 'Micro-ATX'], price: 13900, socket: 'V7', memory: 'DDR5', form: 'Micro-ATX', watts: 50 },
      { id: 'v650-mini', brand: 'Vertex', name: 'Vertex V650 Mini', chips: ['Socket V7', 'DDR5', 'Mini-ITX'], price: 19900, socket: 'V7', memory: 'DDR5', form: 'Mini-ITX', watts: 50 },
      { id: 'x870-pro', brand: 'Auron', name: 'Auron X870 Pro', chips: ['Socket V7', 'DDR5', 'ATX'], price: 31900, socket: 'V7', memory: 'DDR5', form: 'ATX', watts: 50 },
      { id: 'b760', brand: 'Corex', name: 'Corex B760', chips: ['Socket C17', 'DDR4', 'Micro-ATX'], price: 12900, socket: 'C17', memory: 'DDR4', form: 'Micro-ATX', watts: 50 },
      { id: 'z790-max', brand: 'Auron', name: 'Auron Z790 Max', chips: ['Socket C17', 'DDR5', 'ATX'], price: 29900, socket: 'C17', memory: 'DDR5', form: 'ATX', watts: 50 },
    ],
  },
  {
    id: 'memory',
    label: 'Memory',
    parts: [
      { id: 'p16-2x8', brand: 'Pulse', name: 'Pulse 16 GB (2×8)', chips: ['DDR4', '3200 MHz'], price: 3900, type: 'DDR4', sticks: 2, watts: 6 },
      { id: 'p32-4x8', brand: 'Pulse', name: 'Pulse 32 GB (4×8)', chips: ['DDR4', '3600 MHz'], price: 7400, type: 'DDR4', sticks: 4, watts: 12 },
      { id: 'p32-2x16', brand: 'Pulse', name: 'Pulse 32 GB (2×16)', chips: ['DDR5', '6000 MHz'], price: 9900, type: 'DDR5', sticks: 2, watts: 6 },
      { id: 'p64-4x16', brand: 'Pulse', name: 'Pulse 64 GB (4×16)', chips: ['DDR5', '6400 MHz'], price: 19900, type: 'DDR5', sticks: 4, watts: 12 },
    ],
  },
  {
    id: 'gpu',
    label: 'Graphics card',
    parts: [
      { id: 'nova-4060', brand: 'Nova', name: 'Nova 4060', chips: ['8 GB', '115 W', '240 mm'], price: 29900, length: 240, watts: 115 },
      { id: 'rx-7800', brand: 'Vertex', name: 'Vertex RX 7800', chips: ['16 GB', '263 W', '276 mm'], price: 47900, length: 276, watts: 263 },
      { id: 'nova-4070s', brand: 'Nova', name: 'Nova 4070 Super', chips: ['12 GB', '220 W', '305 mm'], price: 58900, length: 305, watts: 220 },
      { id: 'nova-4080s', brand: 'Nova', name: 'Nova 4080 Super', chips: ['16 GB', '320 W', '336 mm'], price: 99900, length: 336, watts: 320 },
    ],
  },
  {
    id: 'cooler',
    label: 'Cooler',
    parts: [
      { id: 'breeze-120', brand: 'Breeze', name: 'Breeze 120', chips: ['Air', '125 mm tall'], price: 2900, height: 125, maxTdp: 95, watts: 3 },
      { id: 'breeze-duo', brand: 'Breeze', name: 'Breeze Tower Duo', chips: ['Air', '165 mm tall'], price: 6900, height: 165, maxTdp: 150, watts: 6 },
      { id: 'tide-240', brand: 'Tide', name: 'Tide 240', chips: ['Liquid', '240 mm radiator'], price: 9900, radiator: 240, maxTdp: 220, watts: 9 },
      { id: 'tide-360', brand: 'Tide', name: 'Tide 360', chips: ['Liquid', '360 mm radiator'], price: 14900, radiator: 360, maxTdp: 300, watts: 12 },
    ],
  },
  {
    id: 'psu',
    label: 'Power supply',
    parts: [
      { id: 'volt-450', brand: 'Volt', name: 'Volt 450', chips: ['450 W'], price: 3900, capacity: 450 },
      { id: 'volt-650', brand: 'Volt', name: 'Volt 650', chips: ['650 W'], price: 6400, capacity: 650 },
      { id: 'volt-850', brand: 'Volt', name: 'Volt 850', chips: ['850 W'], price: 10900, capacity: 850 },
      { id: 'volt-1000', brand: 'Volt', name: 'Volt 1000', chips: ['1000 W'], price: 15900, capacity: 1000 },
    ],
  },
  {
    id: 'case',
    label: 'Case',
    parts: [
      { id: 'frame-mini', brand: 'Frame', name: 'Frame Mini', chips: ['Mini-ITX', 'Compact'], price: 8900, forms: ['Mini-ITX'], maxGpu: 250, maxCooler: 130, maxRadiator: 0 },
      { id: 'frame-mid', brand: 'Frame', name: 'Frame Mid', chips: ['Micro-ATX', 'Glass side'], price: 6900, forms: ['Micro-ATX', 'Mini-ITX'], maxGpu: 320, maxCooler: 170, maxRadiator: 240 },
      { id: 'frame-tower', brand: 'Frame', name: 'Frame Tower', chips: ['ATX', 'High airflow'], price: 12900, forms: ['ATX', 'Micro-ATX', 'Mini-ITX'], maxGpu: 360, maxCooler: 180, maxRadiator: 360 },
    ],
  },
  {
    id: 'storage',
    label: 'Storage',
    parts: [
      { id: 'flash-1tb', brand: 'Flash', name: 'Flash 1 TB', chips: ['Gen 4', '1 TB'], price: 5900, watts: 7 },
      { id: 'flash-2tb', brand: 'Flash', name: 'Flash 2 TB', chips: ['Gen 4', '2 TB'], price: 10900, watts: 7 },
      { id: 'flash-pro-2tb', brand: 'Flash', name: 'Flash Pro 2 TB', chips: ['Gen 5', '2 TB'], price: 19900, watts: 9 },
    ],
  },
]

// Nothing is chosen until the user picks each part
export const emptyBuild = Object.fromEntries(steps.map((s) => [s.id, null]))

export const STOCK_LEFT = 60
// TODO(spec): how is the build adjustment worked out? This rate gives the shown −₹10,146 on the default build.
export const BUILD_ADJUSTMENT_RATE = 0.04556
// The PSU needs 20% headroom over the build's power use
export const PSU_HEADROOM = 1.2

const find = (stepId, partId) => steps.find((s) => s.id === stepId).parts.find((p) => p.id === partId)

export const resolve = (build) => Object.fromEntries(Object.entries(build).map(([k, id]) => [k, id ? find(k, id) : null]))

export const isComplete = (build) => Object.values(build).every(Boolean)

export const powerUse = (parts) =>
  ['cpu', 'board', 'memory', 'gpu', 'cooler', 'storage'].reduce((w, k) => w + (parts[k]?.watts ?? 0), 0)

// Returns the reason `part` (for step `stepId`) clashes with the parts chosen so far, or null if it fits.
// Checks only run against parts that are already chosen.
export function conflict(stepId, part, build) {
  const p = { ...resolve(build), [stepId]: part }
  const { cpu, board, memory, gpu, cooler, psu, case: pcCase } = p
  const socket = () => cpu && board && cpu.socket !== board.socket
  const ram = () => memory && board && memory.type !== board.memory
  const boardFit = () => board && pcCase && !pcCase.forms.includes(board.form)
  const gpuFit = () => gpu && pcCase && gpu.length > pcCase.maxGpu
  const coolerTall = () => cooler?.height && pcCase && cooler.height > pcCase.maxCooler
  const radiator = () => cooler?.radiator && pcCase && cooler.radiator > pcCase.maxRadiator
  const checks = {
    cpu: () =>
      (socket() && `Needs a Socket ${cpu.socket} motherboard`) ||
      (cooler && cooler.maxTdp < cpu.watts && `Your cooler can't handle ${cpu.watts} W`),
    board: () =>
      (socket() && `Socket ${board.socket} doesn't fit the ${cpu.name}`) ||
      (ram() && `Takes ${board.memory}, your memory is ${memory.type}`) ||
      (boardFit() && `${board.form} doesn't fit the ${pcCase.name}`),
    memory: () => ram() && `Board takes ${board.memory}`,
    gpu: () => gpuFit() && `${gpu.length} mm card, case fits ${pcCase.maxGpu} mm`,
    cooler: () =>
      (cpu && cooler.maxTdp < cpu.watts && `Can't cool a ${cpu.watts} W processor`) ||
      (coolerTall() && `Too tall for the ${pcCase.name}`) ||
      (radiator() && `${pcCase.name} has no ${cooler.radiator} mm radiator mount`),
    psu: () => {
      const need = Math.ceil(powerUse(p) * PSU_HEADROOM)
      return psu.capacity < need && `Build needs ${need} W or more`
    },
    case: () =>
      (boardFit() && `Doesn't fit a ${board.form} board`) ||
      (gpuFit() && `Graphics card too long (${gpu.length} mm)`) ||
      (coolerTall() && `Cooler too tall (${cooler.height} mm)`) ||
      (radiator() && `No ${cooler.radiator} mm radiator mount`),
    storage: () => false,
  }
  return (p[stepId] && checks[stepId]()) || null
}
