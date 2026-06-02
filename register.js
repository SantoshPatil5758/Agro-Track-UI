// Toggle password visibility
const eye = document.getElementById("eye");
const password = document.getElementById("password");

eye.addEventListener("click", () => {
    if (password.type === "password") {
        password.type = "text";
        eye.classList.remove("fa-eye");
        eye.classList.add("fa-eye-slash");
    } else {
        password.type = "password";
        eye.classList.remove("fa-eye-slash");
        eye.classList.add("fa-eye");
    }
});

function showRegisterPopup() {
    // Collect values from form inputs
    const firstName = document.querySelector("input[placeholder='First Name']").value;
    const lastName = document.querySelector("input[placeholder='Last Name']").value;
    const email = document.querySelector("input[type='email']").value;
    const mobile = document.querySelector("input[placeholder='Mobile Number']").value;
    const passwordValue = document.getElementById("password").value;

    // Collect selected vehicles
    const vehicles = [];
    document.querySelectorAll(".checkbox-group input[type='checkbox']").forEach((checkbox, index) => {
        if (checkbox.checked) {
            // Map labels to enum values
            const label = checkbox.nextElementSibling.textContent.trim();
            switch (label) {
                case "🚜 Tractor":
                    vehicles.push("TRACTER");
                    break;
                case "🏗️ JCB":
                    vehicles.push("JCB");
                    break;
                case "🚛 Dumper":
                    vehicles.push("DUMPER");
                    break;
                case "👷 Labour":
                    vehicles.push("LABOUR");
                    break;
                default:
                    break;
            }
        }
    });


    // Build request payload
    const userData = {
        firstName: firstName,
        lastName: lastName,
        email: email,
        mobilenumber: mobile,
        password: passwordValue,
        choosevariant: vehicles
    };

    // Send to backend
    fetch("http://localhost:8081/Auth/register", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(userData)
    })
        .then(response => {
            if (!response.ok) {
                throw new Error("Registration failed ❌");
            }
            return response.json();
        })
        .then(data => {
            alert("Registration Successful ✅");
            window.location.href = "login.html"; // redirect after success
        })
        .catch(error => {
            alert(error.message);
        });
}
