import { useState } from "react";

// Using HuggingFace free API 
const HF_API_URL = "https://api-inference.huggingface.co/models/microsoft/Phi-3-mini-4k-instruct";
const HF_TOKEN = import.meta.env.VITE_HF_TOKEN || "";

console.log("HF Token loaded:", HF_TOKEN ? "Yes" : "No");


function Chatbot() {
  const [messages, setMessages] = useState([
    {
      role: "model",
      text: "Hello! I'm your AI Engineering Tutor. Ask me any question about engineering concepts, and I'll help you understand them better. What would you like to learn about today?"
    }
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [apiKeyMissing] = useState(!HF_TOKEN);

  // Fallback responses when no API is configured
  const fallbackResponses = {
    "ml": "Machine Learning is a subset of AI that enables computers to learn from data without being explicitly programmed. Key concepts include:\n\n• Supervised Learning: Learning from labeled data\n• Unsupervised Learning: Finding patterns in unlabeled data\n• Neural Networks: Inspired by human brain structure\n• Deep Learning: Multi-layer neural networks",
    "ai": "Artificial Intelligence (AI) is the simulation of human intelligence by machines. It includes:\n\n• Machine Learning (ML)\n• Natural Language Processing (NLP)\n• Computer Vision\n• Robotics\n• Expert Systems",
    "python": "Python is a versatile programming language popular for AI/ML development. Key features:\n\n• Simple syntax\n• Extensive libraries (TensorFlow, PyTorch, scikit-learn)\n• Strong community support\n• Great for data science",
    "default": "I'd be happy to help you learn about engineering concepts! Please configure your HuggingFace API token in the .env file to get AI-powered responses. In the meantime, here are some topics I can help with:\n\n• Machine Learning (ML)\n• Artificial Intelligence (AI)\n• Python Programming\n• Data Structures\n• Algorithms\n• Web Development"
  };

  const getFallbackResponse = (question) => {
    const q = question.toLowerCase();
    if (q.includes("ml") || q.includes("machine learning")) return fallbackResponses.ml;
    if (q.includes("ai") || q.includes("artificial intelligence")) return fallbackResponses.ai;
    if (q.includes("python") || q.includes("programming")) return fallbackResponses.python;
    return fallbackResponses.default;
  };

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { role: "user", text: input };
    setMessages(prev => [...prev, userMessage]);
    const question = input;
    setInput("");
    setLoading(true);

    // Use fallback if no API token
    if (!HF_TOKEN) {
      const fallback = getFallbackResponse(question);
      setTimeout(() => {
        setMessages(prev => [...prev, { role: "model", text: fallback }]);
        setLoading(false);
      }, 500);
      return;
    }

    try {
      // Use HuggingFace API
      const response = await fetch(HF_API_URL, {
        method: "POST",
        headers: {
          "Authorization": `Bearer ${HF_TOKEN}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          inputs: `You are an AI Engineering Tutor. Answer this question: ${question}`,
          parameters: {
            max_new_tokens: 500,
            temperature: 0.7,
          }
        })
      });

      // Check if response is ok
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }

      const responseText = await response.text();
      console.log("Raw API Response:", responseText);
      
      if (!responseText) {
        throw new Error("Empty response from API");
      }
      
      let data;
      try {
        data = JSON.parse(responseText);
      } catch (parseError) {
        console.error("JSON Parse Error:", parseError);
        throw new Error(`Invalid JSON response`);
      }
      
      console.log("API Response:", data);
      
      let botResponse = "I apologize, but I couldn't generate a response. Please try again.";
      
      if (Array.isArray(data) && data[0] && data[0].generated_text) {
        botResponse = data[0].generated_text;
        // Clean up the response
        botResponse = botResponse.replace(`You are an AI Engineering Tutor. Answer this question: ${question}`, '').trim();
      } else if (data.error) {
        botResponse = `Error: ${data.error}`;
      }

      const modelMessage = {
        role: "model",
        text: botResponse
      };

      setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
      console.error("Fetch Error:", error);
      // Use fallback response on error
      const fallback = getFallbackResponse(question);
      setMessages(prev => [...prev, { role: "model", text: fallback }]);
    }

    setLoading(false);
  };

  const handleKeyPress = (e) => {
    if (e.key === "Enter" && !loading) {
      handleSend();
    }
  };

  return (
    <div className="chatbot-container">
      <div className="chatbot-header">
        <h1>🤖 AI Engineering Tutor</h1>
        <p>Ask questions and get instant answers</p>
      </div>

      {apiKeyMissing && (
        <div className="api-warning">
          ⚠️ API token not configured. Using built-in responses.
          <br />
          <small>Get a free token at: <a href="https://huggingface.co/settings/tokens" target="_blank" rel="noopener noreferrer">HuggingFace Settings</a></small>
        </div>
      )}

      <div className="chat-messages">
        {messages.map((msg, index) => (
          <div key={index} className={`message ${msg.role}`}>
            <div className="message-avatar">
              {msg.role === "model" ? "🤖" : "👤"}
            </div>
            <div className="message-content">
              {msg.text}
            </div>
          </div>
        ))}
        {loading && (
          <div className="message model">
            <div className="message-avatar">🤖</div>
            <div className="message-content">
              <div className="typing-indicator">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="chat-input-container">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyPress={handleKeyPress}
          placeholder="Ask your engineering question..."
          disabled={loading}
        />
        <button onClick={handleSend} disabled={loading || !input.trim()}>
          {loading ? "..." : "Send ➤"}
        </button>
      </div>
    </div>
  );
}

export default Chatbot;