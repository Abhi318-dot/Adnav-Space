async function loadEvents() {
  const res = await fetch("http://localhost:5000/events");
  const data = await res.json();

  const eventsDiv = document.getElementById("events");
  data.forEach(event => {
    eventsDiv.innerHTML += `<p>${event.title}</p>`;
  });
}

loadEvents();

function showLogin() {
  alert("Login feature coming soon 🔐");
}