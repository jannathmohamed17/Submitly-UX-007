
const taskScreen = document.getElementById("taskScreen");
const uploadScreen = document.getElementById("uploadScreen");
const confirmationScreen = document.getElementById("confirmationScreen");

const fileInput = document.getElementById("fileInput");
const fileDetails = document.getElementById("fileDetails");
const message = document.getElementById("message");
const submitButton = document.getElementById("submitButton");

let selectedFile = null;

function showScreen(screen) {
    taskScreen.classList.add("hidden");
    uploadScreen.classList.add("hidden");
    confirmationScreen.classList.add("hidden");

    screen.classList.remove("hidden");
    window.scrollTo(0, 0);
}

document.getElementById("continueButton").addEventListener("click", () => {
    showScreen(uploadScreen);
});

fileInput.addEventListener("change", () => {
    selectedFile = fileInput.files[0];

    message.textContent = "";
    fileDetails.textContent = "";

    if (!selectedFile) {
        return;
    }

    const allowedTypes = [".pdf", ".pptx", ".zip"];
    const fileExtension = selectedFile.name
        .substring(selectedFile.name.lastIndexOf("."))
        .toLowerCase();

    const maximumSize = 25 * 1024 * 1024;

    if (!allowedTypes.includes(fileExtension)) {
        message.textContent = "Unsupported file format. Please select PDF, PPTX, or ZIP.";
        selectedFile = null;
        fileInput.value = "";
        return;
    }

    if (selectedFile.size > maximumSize) {
        message.textContent = "File size exceeds the 25 MB limit.";
        selectedFile = null;
        fileInput.value = "";
        return;
    }

    const fileSize = (selectedFile.size / (1024 * 1024)).toFixed(2);

    fileDetails.textContent =
        `Selected file: ${selectedFile.name} (${fileSize} MB)`;
});

submitButton.addEventListener("click", () => {
    if (!selectedFile) {
        message.textContent = "Please select a valid file before submitting.";
        return;
    }

    // Front-end demonstration only. No file is uploaded to a server.
    document.getElementById("submittedFile").textContent = selectedFile.name;

    document.getElementById("submissionDate").textContent =
        new Date().toLocaleString();

    showScreen(confirmationScreen);
});

document.getElementById("backButton").addEventListener("click", () => {
    showScreen(taskScreen);
});
