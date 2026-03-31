function loginUser() {

    const username = document.getElementById("username").value;
    const password = document.getElementById("password").value;

    // Simple demo login (Hackathon version)
    if(username === "admin" && password === "1234") {

        // save login state
        localStorage.setItem("user", username);

        // go to home page
        window.location.href = "home.html";

    } else {
        document.getElementById("error").innerText =
            "Invalid Username or Password";
    }
}
