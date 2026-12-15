// Renders the CarbonZ lockup: "Carbon" with the Lift Z as its final letter.
document.querySelectorAll("[data-cz-logo]").forEach((el) => {
  el.innerHTML = 'Carbon<svg class="cz-logo__z" viewBox="3 8 58 48" aria-hidden="true" focusable="false"><g transform="translate(32 32) skewX(-10) translate(-32 -32)"><path d="M8.0 16.0 C20.7 20.5 44.7 17.5 56.0 10.0 C43.3 5.5 19.3 8.5 8.0 16.0 Z"/><path d="M52.0 15.0 C37.5 18.2 17.5 35.2 12.0 49.0 C26.5 45.8 46.5 28.8 52.0 15.0 Z"/><path d="M8.0 54.0 C20.7 58.5 44.7 55.5 56.0 48.0 C43.3 43.5 19.3 46.5 8.0 54.0 Z"/></g></svg>';
  el.setAttribute("aria-label", "CarbonZ");
});
