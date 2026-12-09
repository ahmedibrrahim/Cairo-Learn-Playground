import { useSyncExternalStore } from "react";

// true once the page runs in the browser, false on the server and during
// the very first render. Progress is saved in the browser, so components
// use this to wait for it instead of briefly showing an empty state.
const noSubscribe = () => () => {};

export function useIsClient() {
  return useSyncExternalStore(noSubscribe, () => true, () => false);
}
