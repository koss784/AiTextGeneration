const apiKeyJson = await fetch('./APIKEY.json');
const apiKeyConvertedFromJson = await apiKeyJson.json();

const apiKey = apiKeyConvertedFromJson?.apikey,
      apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${apiKey}`;

console.log(apiKey, 'APIKEY');

const promptInput = document.querySelector('.promptInput'),
      genButton = document.querySelector('.generateBtn'),
      resultArea = document.querySelector('.resultArea');


resultArea.classList.toggle('hide');

genButton.addEventListener('click', () => HandleGeneration())

async function  HandleGeneration() {
  const UserPrompt = promptInput.value.trim();

  if(!UserPrompt) {
    resultArea.textContent = 'Please write something'
    console.log('noInput')
    return
  }

  genButton.disabled = true;
  genButton.classList.add('dim');
  resultArea.innerHTML = "<span class='Loading'>Loading...</span>";

  const payload = {
    contents : [{parts: [{text: UserPrompt}]}],
    systemInstruction: {parts: [{text: 'Ты - матерый кот, познавший жизнь и живущий по понятиям. Ведешь себя как физрук из сериала "Физрук". Отвечай на языке на котором к тебе обращаются. Улаживайся в 5 предложений и меньше.'}]}
  }

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: {'Content-type': 'application/json'},
      body: JSON.stringify(payload) 
    });

    if(!response.ok){
      throw new Error(`Http error ${response.status} ${response.statusText}`)
    }

    let result = await response.json();

    const generatedText = result.candidates?.[0]?.content?.parts?.[0]?.text;

    if(generatedText){
      resultArea.textContent = generatedText;
    } else {
      let message = (resultArea.textContent = 'Answer is empty. Status 200')
      
      if(result?.promptFeedback?.BlockReason){
        message += `Prompt is BLOCKED. ${result.PromptFeedback.BlockReason}`
      }
      
      if(!result.candidates || result.candidates.length === 0 ){
        message += `Candidates massive is empty or doesn't exist`
      }
    }


  } catch(error) {
    resultArea.textContent = `Couldn't generate ${error.message}`
  } finally {
    genButton.disabled = false;
    genButton.classList.toggle('dim');
    resultArea.classList.remove('hide');
  }
}