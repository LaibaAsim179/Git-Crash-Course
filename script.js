function showMessage() {
    let name = document.getElementById("name").value;
    let message = document.getElementById("message");

    if (name.trim() === "") {
        message.innerHTML = "Please enter your name!";
    } else {
        message.innerHTML = "Welcome, " + name + "! Thanks for visiting.";
    }
}
