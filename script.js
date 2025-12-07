const API_KEY = 'AIzaSyD8Tp1bLoFOSN3ZH-rf0JhX7iuGxHKuKIk';
const API_URL = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent';

const chatMessages = document.getElementById('chat-message');
const userInput = document.getElementById('user-input');
const sendButton = document.getElementById('send-button');

async function generateResponse(prompt) {
    const response = await fetch(`${API_URL}?key=${API_KEY}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            contents: [
                { parts: [{ text: prompt }] }
            ]
        })
    });

    if (!response.ok) {
        console.log(await response.text());
        throw new Error("API Request Failed");
    }

    const data = await response.json();
    return data.candidates[0].content.parts[0].text;
}

function cleanResponse(text) {
    return text
        .replace(/#{1,6}\s?/g, '')
        .replace(/\*\*/g, '')
        .replace(/\n{3,}/g, '\n\n')
        .trim();
}

function addMessage(message, isUser) {
    const messageElement = document.createElement('div');
    messageElement.classList.add('message', isUser ? 'user-message' : 'bot-message');

    const messageContent = document.createElement('div');
    messageContent.classList.add('message-content');
    messageContent.textContent = message;

    messageElement.appendChild(messageContent);

    chatMessages.appendChild(messageElement);
}

async function handleUserInput() {
    const userMessage = userInput.value.trim();

    if (userMessage) {
        addMessage(userMessage, true);
        userInput.value = '';
        sendButton.disabled = true;
        userInput.disabled = true;
    }

    try {
        const botMessage = await generateResponse(userMessage);
        addMessage(cleanResponse(botMessage), false);

    } catch (error) {
        console.error(error);
        addMessage("Oops! I couldn't process your request.", false);

    } finally {
        sendButton.disabled = false;
        userInput.disabled = false;
        userInput.focus();
    }
}

sendButton.addEventListener('click', handleUserInput);

userInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        handleUserInput();
    }
});
