const API_URL = window.location.hostname === "localhost" ||
                window.location.hostname === "127.0.0.1"
    ? "http://localhost:5000"
    : "https://check-if-it-works.onrender.com/";

const form = document.getElementById("registrationForm");
const message = document.getElementById("message");

form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;

    try {
        const response = await fetch(`${API_URL}/register`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                name: name,
                email: email
            })
        });

        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || "Registration failed");
        }

        message.textContent = data.message;
        form.reset();

    } catch (error) {
        message.textContent = error.message;
    }
});

document.getElementById("loadStudents")
    .addEventListener("click", async () => {

    try {
        const response = await fetch(`${API_URL}/students`);

        if (!response.ok) {
            throw new Error("Failed to load students");
        }

        const students = await response.json();

        const list = document.getElementById("studentList");
        list.innerHTML = "";

        students.forEach(student => {
            const li = document.createElement("li");
            li.textContent = `${student.name} - ${student.email}`;
            list.appendChild(li);
        });

    } catch (error) {
        message.textContent = error.message;
    }
});