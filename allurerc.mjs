// Allure 3 settings: use the classic Allure 2 style dashboard.
export default {
  name: "Allure Report",
  output: "./allure-report",
  plugins: {
    allure2: {
      options: {
        reportLanguage: "en",
      },
    },
  },
};
