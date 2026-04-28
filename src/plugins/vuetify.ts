import { createVuetify, type ThemeDefinition } from "vuetify";
import "vuetify/styles";
import { aliases, mdi } from "vuetify/iconsets/mdi-svg";

const lightTheme: ThemeDefinition = {
  dark: false,
  colors: {
    primary: "#3683FB",
    secondary: "#812DD3",
    error: "#D63D3D",
    success: "#33E1A3",
    warning: "#FA7D35",
  },
};

const darkTheme: ThemeDefinition = {
  dark: true,
  colors: {
    primary: "#5596FB",
    secondary: "#A955FC",
    error: "#FF7C7C",
    success: "#55FBBF",
    warning: "#FB965F",
  },
};

export function createAppVuetify() {
  return createVuetify({
    theme: {
      defaultTheme: "light",
      themes: { light: lightTheme, dark: darkTheme },
    },
    icons: {
      defaultSet: "mdi",
      aliases,
      sets: { mdi },
    },
  });
}
