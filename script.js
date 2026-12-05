const proxyUrl = "https://proxy-key-sz43.onrender.com/chat";

const questionBox = document.getElementById("question");
const askButton = document.getElementById("ask-btn");
const statusText = document.getElementById("status");
const answer = document.getElementById("answer");

console.log("script loaded");

async function askTruck() {
  console.log("Button clicked");
  if (questionBox.value.trim() === "") {
    statusText.textContent = "Please enter a question.";
    return;
  }

  statusText.textContent = "Asking the truck...";
  answer.textContent = "";

  try {
    const response = await fetch(proxyUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ message: questionBox.value }),
    });

    const data = await response.json();
    console.log(data);

    if (!response.ok) {
      statusText.textContent = data.error;
      return;
    }
    answer.textContent = data.reply;

    statusText.textContent = "";
  } catch (error) {
    statusText.textContent = "Can't reach the proxy. Try again in a minute.";
  }
}

askButton.addEventListener("click", askTruck);
