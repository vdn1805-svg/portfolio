/**
 * Runs work once the page has loaded and the browser has nothing urgent to do.
 * Returns a function that cancels it.
 */
export function whenIdle(work: () => void) {
  let cancelIdle = () => {};

  const wait = () => {
    // Safari has no requestIdleCallback, so it gets a short delay instead.
    if ("requestIdleCallback" in window) {
      const id = window.requestIdleCallback(work, { timeout: 2000 });
      cancelIdle = () => window.cancelIdleCallback(id);
    } else {
      const id = setTimeout(work, 300);
      cancelIdle = () => clearTimeout(id);
    }
  };

  if (document.readyState === "complete") wait();
  else window.addEventListener("load", wait, { once: true });

  return () => {
    window.removeEventListener("load", wait);
    cancelIdle();
  };
}
