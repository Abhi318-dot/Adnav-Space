async function sendData() {
  const input = document.getElementById("dataInput").value;

  const response = await fetch("http://localhost:5000/analyze", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({ numbers: input })
  });

  const data = await response.json();

  document.getElementById("result").innerHTML = `
    Mean: ${data.mean} <br>
    Sum: ${data.sum}
  `;
}