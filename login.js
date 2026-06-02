function loginUser() {
    const userData = {
        email: document.getElementById("email").value,
        password: document.getElementById("password").value
    };

    fetch("http://localhost:8081/Auth/login", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    })
    .then(response => {
        if (!response.ok) {
            throw new Error("Login failed ❌");
        }
        return response.text();
    })
    .then(data => {
        alert("Login Successful ✅");
        window.location.href = "index.html";
    })
    .catch(error => {
        alert(error.message);
    });
}
