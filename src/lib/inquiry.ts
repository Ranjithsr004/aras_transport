export const INQUIRY_EVENT = 'aras:select-service'

let pendingService = ''

/** Preselect a service in the inquiry form. */
export function requestService(service: string): void {
  pendingService = service
  window.dispatchEvent(new CustomEvent<string>(INQUIRY_EVENT, { detail: service }))
}

/** Used by the form when it mounts after a cross-page navigation. */
export function consumePendingService(): string {
  const service = pendingService
  pendingService = ''
  return service
}
