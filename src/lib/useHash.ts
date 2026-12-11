import { useSyncExternalStore } from "react";

// The part at the end of the page's address after "#", e.g. "safety" for
// ".../before-you-start#safety", or "" if there is none. It is always "" on
// the server, which never sees this part of an address.
function subscribe(listener: () => void) {
  window.addEventListener("hashchange", listener);
  return () => window.removeEventListener("hashchange", listener);
}
const readHash = () => window.location.hash.slice(1);

export function useHash() {
  return useSyncExternalStore(subscribe, readHash, () => "");
}
