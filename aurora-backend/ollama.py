from flask import Flask, request, jsonify
from flask_cors import CORS
import requests

app = Flask(__name__)
CORS(app)

OLLAMA_URL = "http://localhost:11434/api/generate"

@app.route("/chat", methods=["POST"])
def chat():

    user_message = request.json.get("message")

    prompt = f"""
You are Aurora AI Health Companion.

Give friendly health guidance.

User:
{user_message}
"""

    response = requests.post(
        OLLAMA_URL,
        json={
            "model": "qwen2.5:latest",
            "prompt": prompt,
            "stream": False
        }
    )

    result = response.json()

    return jsonify({
        "reply": result["response"]
    })


if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)