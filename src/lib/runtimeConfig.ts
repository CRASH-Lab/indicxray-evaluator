// Runtime config written by docker/env-config.sh from Cloud Run env vars.
type RuntimeEnv = { API_URL?: string; CASES_OPEN?: string }

const env = (): RuntimeEnv => (window as { __ENV__?: RuntimeEnv }).__ENV__ || {}

// Cases stay hidden from doctors until CASES_OPEN=true is set on the container.
// Locally, VITE_CASES_OPEN=true in .env opens them.
export const casesOpen = (): boolean =>
  (env().CASES_OPEN ?? import.meta.env.VITE_CASES_OPEN ?? '').toString().toLowerCase() === 'true'
