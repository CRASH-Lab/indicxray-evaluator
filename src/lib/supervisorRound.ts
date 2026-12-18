// Which evaluation round the supervisor pages show. Kept in the page URL as
// ?round=, so a link or a reload keeps the same view.
// When a new round opens, add it here and make it the default.

export const SUPERVISOR_ROUND_OPTIONS = [
  { value: '2', label: 'Round 2' },
  { value: '1', label: 'Round 1' },
  { value: 'all', label: 'All rounds' },
] as const

export const DEFAULT_SUPERVISOR_ROUND = '2'

export function supervisorRoundFromParams(params: URLSearchParams): string {
  const value = params.get('round')
  return SUPERVISOR_ROUND_OPTIONS.some((option) => option.value === value)
    ? (value as string)
    : DEFAULT_SUPERVISOR_ROUND
}

export function supervisorRoundLabel(round: string): string {
  return SUPERVISOR_ROUND_OPTIONS.find((option) => option.value === round)?.label ?? `Round ${round}`
}
