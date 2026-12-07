const email_btn = document.getElementById("email");
const github_btn = document.getElementById("github");

function sendEmail() {
    const emailTo = "miluiz147@gmail.com";
    const subject = "Contato pelo portfólio";
    const message = "Olá! Gostaria de conversar.";

    const url =
        "https://mail.google.com/mail/?view=cm&fs=1" +
        "&to=" + encodeURIComponent(emailTo) +
        "&su=" + encodeURIComponent(subject) +
        "&body=" + encodeURIComponent(message);

    window.open(url, "_blank");
}

email_btn.addEventListener("click", sendEmail);

github_btn.addEventListener("click", () => {
    window.open("https://github.com/MigLuiz", "_blank");
});
