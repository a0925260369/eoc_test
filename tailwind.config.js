/** @type {import('tailwindcss').Config} */
import data from './src/data/testData.json'
const themeStyle = "default";
const themeList = {
  default: {
    primary: "#4a84f1",
    primaryFocus: "#1a64f0",
    primaryContent: "#f6f7fe",
    secondary: "#f8df88",
    secondaryFocus: "#f9c409",
    secondaryContent: "#f6f7fe",
    accent: "#dbf4e4",
    accentFocus: "#23cf60",
    accentContent: "#f6f7fe",
    neutral: "#3d4451",
    neutralFocus: "#2a2e37",
    neutralContent: "#ffffff",
    base100: "#ffffff",
    base200: "#f9fafb",
    base300: "#d1d5db",
    baseContent: "#1f2937",
    info: "#2094f3",
    success: "#009485",
    warning: "#ff9900",
    error: "#ff5724"
  },
  darkMode: {
    primary: "#3d4451",
    primaryFocus: "#2a2e37",
    primaryContent: "#ffffff",
    secondary: "#3d4451",
    secondaryFocus: "#2a2e37",
    secondaryContent: "#ffffff",
    accent: "#3d4451",
    accentFocus: "#2a2e37",
    accentContent: "#ffffff",
    neutral: "#3d4451",
    neutralFocus: "#2a2e37",
    neutralContent: "#ffffff",
    base100: "#ffffff",
    base200: "#f9fafb",
    base300: "#d1d5db",
    baseContent: "#1f2937",
    info: "#d1d5db",
    success: "#d1d5db",
    warning: "#d1d5db",
    error: "#d1d5db"
  }
};
export default {
  content: [
    "./src/components/**/*.{html,vue}",
    "./src/templates/**/*.{html,vue}"
  ],
  // safelist: [
  //   'font-bold',
  //   'italic',
  //   'list-disc',
  //   'mx-8',
  //   'my-4',
  //   'mt-2',
  //   'mb-2',
  //   'mb-4',
  //   "border",
  //   "border-black",
  //   'text-blue-700',
  // ],
  safelist: ['ml-2','ml-8'].concat(data.classList),
  theme: {
    screens: {
      sm: "640px",
      md: "768px",
      lg: "1024px",
      xl: "1280px"
    },
    extend: {
      colors: {
        primary: themeList[themeStyle].primary,
        primaryFocus: themeList[themeStyle].primaryFocus,
        primaryContent: themeList[themeStyle].primaryContent,
        secondary: themeList[themeStyle].secondary,
        secondaryFocus: themeList[themeStyle].secondaryFocus,
        secondaryContent: themeList[themeStyle].secondaryContent,
        accent: themeList[themeStyle].accent,
        accentFocus: themeList[themeStyle].accentFocus,
        accentContent: themeList[themeStyle].accentContent,
        neutral: themeList[themeStyle].neutral,
        neutralFocus: themeList[themeStyle].neutralFocus,
        neutralContent: themeList[themeStyle].neutralContent,
        base100: themeList[themeStyle].base100,
        base200: themeList[themeStyle].base200,
        base300: themeList[themeStyle].base300,
        baseContent: themeList[themeStyle].baseContent,
        info: themeList[themeStyle].info,
        success: themeList[themeStyle].success,
        warning: themeList[themeStyle].warning,
        error: themeList[themeStyle].error
      }
    }
  },
  plugins: []
}