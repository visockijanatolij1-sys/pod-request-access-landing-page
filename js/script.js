const form = document.querySelector(".content-form");
const input = document.querySelector(".content-form_input");
const errorText = document.querySelector(".error-text");

form.addEventListener("submit", (event) => {
    event.preventDefault();

    let inputValue = input.value.trim();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (inputValue === ""){
        errorText.classList.remove("hidden");
        input.classList.add("error");
        input.setAttribute("aria-invalid", "true");
        return;
    }

    if (!emailRegex.test(inputValue)){
        errorText.classList.remove("hidden");
        input.classList.add("error");
        input.setAttribute("aria-invalid", "true");
        return;
    }

    errorText.classList.add("hidden");
    input.classList.remove("error");
    input.setAttribute("aria-invalid", "false");
});