// Apple-style spring (damping ratio + response), stepped once per frame.
// damping 1 = critically damped (no overshoot); < 1 overshoots (use after a flick).
export function stepSpring(s, target, dt, response = 0.4, damping = 1) {
  const k = (2 * Math.PI / response) ** 2
  const c = (4 * Math.PI * damping) / response
  s.v += (-k * (s.x - target) - c * s.v) * dt
  s.x += s.v * dt
}

export const atRest = (s, target, eps = 0.01) => Math.abs(s.x - target) < eps && Math.abs(s.v) < eps

// Where a flick would come to rest (Apple's projection, deceleration-rate form)
export const project = (velocityPerSec, decel = 0.996) => ((velocityPerSec / 1000) * decel) / (1 - decel)

// Frame delta in seconds, clamped so a dropped frame / background tab can't explode the spring
export const frameDt = (now, last) => Math.min((now - last) / 1000, 1 / 30)
