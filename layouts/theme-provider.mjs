export function getThemeContainer() {
  return {
    name: "default",
    colorMode: "light"
  };
}

export function renderThemeAttributes(theme) {
  return `data-theme="${theme.name}" data-color-mode="${theme.colorMode}"`;
}
