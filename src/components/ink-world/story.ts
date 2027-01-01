export const chapters = [
  { title: 'The Closing Zone', line: 'Once, Lynx Onyx wandered an endless map. Hollow lobbies. Victories that left no trace.', note: 'A warrior without a worthy arena.' },
  { title: 'The Gates of Singularity', line: 'Then the Safe Zone began to collapse. Beyond the storm stood a breach that no squad had crossed.', note: 'The last refuge was not a refuge at all.' },
  { title: 'The Onyx Talons', line: 'I broke the seal. Beyond it waited no throne, no promised victory. Only rivals—and the blades that would remember them.', note: 'A weapon is nothing without the hands that earn it.' },
  { title: 'Inside the Singularity', line: 'The storm fell silent. I stepped into the final circle—not to inherit a legend, but to write one.', note: 'Your next chapter starts here.' },
] as const;
export const relics = [
  { title: 'Onyx Talons', lore: 'Twin edges drawn from the breach. Silent until the final circle.', purpose: 'The warrior’s resolve', detail: 'An original relic from the Lynx Onyx story.' },
  { title: 'Supply Drop Monolith', lore: 'A sealed fragment of the old arena. Its pulse guides the scattered squad home.', purpose: 'Room ID & password', detail: 'Find your room details inside the VeloRix app before your match.' },
  { title: 'Payout Core', lore: 'What survives the storm is carried in the core. A victory remembered, not merely claimed.', purpose: 'Verified match results', detail: 'Payouts follow result verification. Check the app for eligibility and timing.' },
] as const;
export function clampProgress(value: number, last = 3) { return Math.max(0, Math.min(last, Number.isFinite(value) ? value : 0)); }
export function damp(current: number, target: number, dt: number, speed = 7) { return current + (target - current) * (1 - Math.exp(-speed * Math.max(0, Math.min(dt, .05)))); }
export function scrollProgress(top: number, viewport: number) { return clampProgress(top / Math.max(viewport, 1)); }
