# ask-the-truck-

## How it works

The webpage sends a question to a Render proxy. The proxy attaches the secret Gemini API key, sends the request to Gemini, and returns Gemini's reply. The webpage then displays the answer to the user.

## Where the key is

The Gemini API key is stored securely as a Render environment variable called GEMINI_API_KEY. It is not included in this repository, not written anywhere in the webpage code, and never exposed to the browser. To verify this, I searched the repository for API keys beginning with "AIza" and found no matches.

## Links

- Live site: https://jenna-aurora.github.io/ask-the-truck/
- proxy-key: https://proxy-key-sz43.onrender.com/
