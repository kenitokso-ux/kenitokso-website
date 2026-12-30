document.addEventListener("DOMContentLoaded", function() {

    const button = document.querySelector(".btn");
    const message = document.querySelector("#message");

    button.addEventListener("click", function(event) {

        event.preventDefault();

        message.textContent = "Welcome! Your journey starts here.";

    });

});

