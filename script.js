function openEnvelope() {

    const envelope = document.getElementById("envelope");
    const hint = document.getElementById("hint");
    const message = document.getElementById("message");

    // Prevent opening more than once
    if (envelope.classList.contains("open")) {
        return;
    }

    // Open envelope
    envelope.classList.add("open");

    // Hide click instruction
    hint.style.display = "none";

    // Show birthday message
    setTimeout(() => {

        envelope.style.display = "none";

        message.style.display = "block";

    }, 1800);

}