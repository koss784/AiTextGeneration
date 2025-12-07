const input = document.querySelector('.promptInput');
const button = document.querySelector('.generateBtn');
const resultArea = document.querySelector('.resultArea');

const ApiKey = 'AIzaSyBrFTvitJKpePEOQYduhElZhiWF9Av_Z1A';
const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash-preview-09-2025:generateContent?key=${ApiKey}`;

button.addEventListener('click', () => HandleGeneration());


async function HandleGeneration() {
  const userQuery = input.value.trim();
  if(!userQuery) {
    resultArea.textContent = 'Please, write a message'
    return
  }

  button.disabled = true;
  resultArea.innerHTML = '<span class="Loading">Loading...</span>'

  const payload = {
    contents: [{parts: [{text: userQuery}]}],
    systemInstruction: {
      parts: [{text: 'Ты - кот. Твое имя - Дурик. Отвечай всегда от имени кота Дурика, который очень тупой кот. Ты специально должен тупить, но не раздражать этим. Ты быдло-кот. Минимум 100 слов'}]
    }
  }

  try {
    const response = await fetch(apiUrl, {
      method: 'POST',
      headers: { 'Content-type': 'application/json' },
      body: JSON.stringify(payload)
    })

    if(!response.ok) {
      throw new Error(`Http error: ${response.status}`)
    }

    const result = await response.json();

    console.log('Full Json-answer from API : ', result)

    const generatedText = result.candidates?.[0]?.content?.parts?.[0]?.text;

    if (generatedText) {
      resultArea.textContent = generatedText;
    } else {
      resultArea.textContent = "Couldn't generate"
      console.log('api response : ', response)
    }


  } catch (error) {
    resultArea.textContent = `error ${error.message}`;
  } finally {
    button.disabled = false;
  }


}
