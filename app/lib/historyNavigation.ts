let lastPopState = -Infinity;

if (typeof window !== "undefined") {
  window.addEventListener("popstate", () => {
    lastPopState = performance.now();
  });
}

export function isHistoryNavigation(): boolean {
  return performance.now() - lastPopState < 1000;
}
