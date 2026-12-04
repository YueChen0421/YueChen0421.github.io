// The English page sets <html lang="en">. Tests import these modules in Node, where there is no document.
export const en = typeof document !== "undefined" && document.documentElement.lang === "en";
