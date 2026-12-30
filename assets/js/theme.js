(function () {
  let savedTheme;
  try {
    savedTheme = localStorage.getItem("nexora-theme");
  } catch (error) {
    /* Storage may be unavailable. */
  }
  const dark =
    savedTheme === "dark" ||
    (!savedTheme &&
      window.matchMedia &&
      window.matchMedia("(prefers-color-scheme: dark)").matches);
  document.documentElement.dataset.theme = dark ? "dark" : "light";
})();
