document.addEventListener('DOMContentLoaded', () => {
    const promptInput = document.getElementById('userInput');
    const generateButton = document.getElementById('generateButton');
    const outputArea = document.getElementById('output');

    generateButton.addEventListener('click', () => {
        const userInput = promptInput.value.trim();
        if (userInput === '') {
            outputArea.textContent = 'Please enter a prompt.';
            return;
        }
        outputArea.textContent = 'Generating...';

        fetch("https://api.deepai.org/api/text-generator", {
            method: "POST",
            headers: {
                "Api-Key": "0d24c43a-986d-47ea-8607-e4916f3de325", // Your DeepAI API key
                "Content-Type": "application/x-www-form-urlencoded"
            },
            body: `text=${encodeURIComponent(userInput)}`
        })
        .then(response => {
            if (!response.ok) {
                throw new Error(`API error: ${response.status}`);
            }
            return response.json();
        })
        .then(data => {
            if (data.output) {
                outputArea.textContent = data.output;
            } else {
                outputArea.textContent = "Sorry, could not generate a prompt. Try again.";
            }
        })
        .catch(error => {
            outputArea.textContent = "Error: " + error.message;
        });
    });
});