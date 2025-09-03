const apiKey = 'fw_3ZkFAY8EdBjqNeuNFLoTXMWj'; // Your API key

const textInput = document.getElementById('textInput');
const languageSelect = document.getElementById('language');
const translateBtn = document.getElementById('translateBtn');
const resultDiv = document.getElementById('result');

async function translateText() {
  const text = textInput.value.trim();
  const language = languageSelect.value;

  if (!text) {
    resultDiv.textContent = 'Please enter some text to translate.';
    return;
  }

  translateBtn.disabled = true;
  resultDiv.textContent = "Dobby's cooking up your translation...";

  const systemPrompt = "You are Dobby 8B, a confident and witty AI. Translate the user's text into " + language + " with bold, natural phrasing.";
  const userPrompt = `Translate this into ${language}: "${text}"`;

  try {
    const response = await fetch('https://api.fireworks.ai/inference/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        'Authorization': `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model: 'accounts/sentientfoundation-serverless/models/dobby-mini-unhinged-plus-llama-3-1-8b',
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        max_tokens: 80,
        temperature: 0.7,
        top_p: 1,
        top_k: 40
      })
    });

    const data = await response.json();
    const translated = data.choices[0].message.content.trim();
    resultDiv.textContent = translated;
  } catch (error) {
    resultDiv.textContent = "Dobby's stuck, try again later!";
  }

  translateBtn.disabled = false;
}

translateBtn.addEventListener('click', translateText);

textInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    translateText();
  }
});
