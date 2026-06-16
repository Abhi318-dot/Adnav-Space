const API = "http://localhost:5000/api";

// LOGIN
async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch(API + "/auth/login", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();
  localStorage.setItem("token", data.token);

  window.location.href = "dashboard.html";
}

// LOAD EVENTS
async function loadEvents() {
  const res = await fetch(API + "/events");
  const data = await res.json();

  const list = document.getElementById("events");
  list.innerHTML = "";

  data.forEach(e => {
    const li = document.createElement("li");
    li.innerText = e.title + " - " + e.date;
    list.appendChild(li);
  });
}