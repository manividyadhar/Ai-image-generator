function hideAll() {
    document.querySelectorAll(".section").forEach(section => {
        section.classList.remove("active");
    });
}

function showUpload() {
    hideAll();
    setTimeout(() => {
        document.getElementById("upload").classList.add("active");
    }, 100);
}

function showResult() {
    hideAll();
    setTimeout(() => {
        document.getElementById("result").classList.add("active");
    }, 100);
}

function goHome() {
    hideAll();
    setTimeout(() => {
        document.getElementById("home").classList.add("active");
    }, 100);
}

function goUpload() {
    hideAll();
    setTimeout(() => {
        document.getElementById("upload").classList.add("active");
    }, 100);
}