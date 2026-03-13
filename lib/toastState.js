export function setLastToastMessage(message) {
  if (typeof window !== "undefined") {
    window.__LAST_TOAST_MESSAGE__ = message;
  }
}
