/** @type {import('tailwindcss').Config} */
module.exports = {
  // content: ["./src/**/*.{html,js}"],
  content: ["./src/**/*.{html,js}", "index.html"],
  // content: ["index.html"],
  theme: {
    extend: {
      fontFamily: {
        cambria: ["Cambria"],
        goblinOne: ["Goblin One"],
        SplineSansMono: ["SplineSansMono"],
        FiraCode: ["FiraCode"],
        Inheritance: ["Inheritance"],
        courierNew: ["Courier New"],
        tahoma: ["Tahoma"],
      },
      colors: {
        primary: "#FFBF69",
        secondary: "#64748b",
        dark: "#0f172a",
        blackOri: "#000000",
      },
    },
  },
  plugins: [],
};
