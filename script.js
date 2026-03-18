let water = 0, exercise = 0, sleep = 0;

function addWater() {
  water++;
  document.getElementById("water").innerText = water;
}

function addExercise() {
  exercise += 10;
  document.getElementById("exercise").innerText = exercise;
}

function addSleep() {
  sleep++;
  document.getElementById("sleep").innerText = sleep;
}

async function send() {
  const input = document.getElementById("input");
  const msg = input.value;

  document.getElementById("chat").innerHTML += `<p><b>You:</b> ${msg}</p>`;

  const res = await fetch("http://localhost:3000/chat", {
    method: "POST",
    headers: {"Content-Type": "application/json"},
    body: JSON.stringify({message: msg})
  });

  const data = await res.json();

  document.getElementById("chat").innerHTML +=
    `<p><b>Bot:</b> ${data.content}</p>`;

  input.value = "";
}
function sendMessage() {
  let input = document.getElementById("userInput");
  let msg = input.value.toLowerCase();
  let chat = document.getElementById("chat");

  chat.innerHTML += `<div class='user'>${input.value}</div>`;

  let reply = "Sorry, I can help with water, exercise, sleep, or diet.";

  if (msg.includes("water")) reply = "Drink 2–3 liters of water daily.";
  else if (msg.includes("exercise")) reply = "Exercise 30 minutes daily.";
  else if (msg.includes("sleep")) reply = "Adults need 7–9 hours of sleep.";
  else if (msg.includes("diet") || msg.includes("food"))
    reply = "Eat fruits, vegetables, and balanced meals.";
  else if (msg.includes("hi") || msg.includes("hello"))
    reply = "Hello! I'm your Health Assistant 👋";

  chat.innerHTML += `<div class='bot'>${reply}</div>`;
  input.value = "";
}
