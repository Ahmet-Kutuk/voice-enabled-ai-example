const startButton = document.getElementById("startBtn");
const stopButton = document.getElementById("stopBtn");
const speechText = document.getElementById("transcriptText");
const resultText = document.getElementById("responseText");

let speechResponse = "";

const askToGemini = async (message) => {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash-exp:generateContent?key=${CONFIG.API_KEY}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        contents: [{ parts: [{ text: message }] }],
      }),
    }
  );
  const data = await response.json();
  return data.candidates[0].content.parts[0].text;
};
const recognition = new window.webkitSpeechRecognition();
recognition.lang = "tr-TR";
recognition.interimResults = false;
recognition.continuous = true;

startButton.addEventListener("click", () => {
  recognition.start();
  startButton.disabled = true;
  stopButton.disabled = false;
});

stopButton.addEventListener("click", () => {
  recognition.stop();
  startButton.disabled = false;
  stopButton.disabled = true;
});

recognition.addEventListener("result", (event) => {
  const transcript = Array.from(event.results)
    .map((result) => result[0])
    .map((result) => result.transcript)
    .join("");

  speechResponse = transcript;
  speechText.textContent = transcript;
});

recognition.addEventListener("end", () => {
  startButton.disabled = false;
  stopButton.disabled = true;

  if (speechResponse)
    askToGemini(speechResponse).then((response) => {
      resultText.textContent = response;
    });
});
