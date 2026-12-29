const savedTheme = localStorage.getItem("portfolio-theme")

if (savedTheme) {
    document.documentElement.dataset.theme = savedTheme;
}

const buttons = document.querySelectorAll(".theme-picker button");

buttons.forEach(button => {
    button.addEventListener("click", () => {

        const theme = button.dataset.theme;

        document.documentElement.dataset.theme = theme;

        localStorage.setItem("portfolio-theme", theme);
    });
});