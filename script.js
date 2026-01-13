// Write your JavaScript code here
const closeBtn = document.getElementById("closeBtn");
const signUpBox = document.getElementById("signupBox");

closeBtn.addEventListener("click", () => {
    signUpBox.style.display = "none"
});

const updateCheck = document.getElementById("updateCheck");

updateCheck.addEventListener("change", () => {
    if (updateCheck.checked) {
        alert("you will not recieve updates")
    }
})

