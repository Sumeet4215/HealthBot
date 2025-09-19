import { useState } from "react";

export default function App() {
  const [showChatbot, setShowChatbot] = useState(false);
  const [messages, setMessages] = useState([
    { from: "bot", text: "Hello! I’m your HealthGuard assistant 👩‍⚕️. How can I help you today?" }
  ]);
  const [input, setInput] = useState("");

  const sendMessage = () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { from: "user", text: input }];
    setMessages(newMessages);

    // Fake bot reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { from: "bot", text: "This is a demo reply. In the real app, backend would respond here." }
      ]);
    }, 800);

    setInput("");
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center">
      {/* Header */}
      <header className="w-full bg-blue-600 text-white p-6 text-center shadow">
        <h1 className="text-3xl font-bold">HealthGuard 🛡️</h1>
        <p className="mt-1 text-gray-200">Smart Healthcare Companion Prototype</p>
      </header>

      {/* Main Sections */}
      <main className="flex-1 w-full max-w-5xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Vaccination */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold">💉 Vaccination</h2>
          <p className="text-gray-600 mt-2">
            Track vaccination schedules, set reminders, and access verified information.
          </p>
        </div>

        {/* Disease Awareness */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold">🩺 Disease Awareness</h2>
          <p className="text-gray-600 mt-2">
            Learn about symptoms, prevention tips, and treatment options for common diseases.
          </p>
        </div>

        {/* Nutrition & Fitness */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold">🥗 Nutrition & Fitness</h2>
          <p className="text-gray-600 mt-2">
            Get diet recommendations and simple fitness tips for a healthier lifestyle.
          </p>
        </div>

        {/* Chatbot */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <h2 className="text-xl font-semibold">🤖 Chatbot Assistant</h2>
          <p className="text-gray-600 mt-2">
            Ask health-related queries anytime with our AI-powered assistant.
          </p>
          <button
            onClick={() => setShowChatbot(!showChatbot)}
            className="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600"
          >
            {showChatbot ? "Close Chatbot" : "Open Chatbot"}
          </button>
        </div>
      </main>

      {/* Chatbot Demo */}
      {showChatbot && (
        <div className="fixed bottom-6 right-6 w-80 bg-white rounded-2xl shadow-lg flex flex-col">
          <div className="p-3 bg-blue-500 text-white font-semibold rounded-t-2xl">
            HealthGuard Chatbot
          </div>
          <div className="flex-1 p-3 overflow-y-auto h-64 space-y-2">
            {messages.map((msg, i) => (
              <div
                key={i}
                className={`p-2 rounded-lg ${
                  msg.from === "user" ? "bg-blue-100 text-right" : "bg-gray-200 text-left"
                }`}
              >
                {msg.text}
              </div>
            ))}
          </div>
          <div className="p-3 flex gap-2 border-t">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && sendMessage()}
              placeholder="Type a message..."
              className="flex-1 border rounded-lg px-2 py-1 text-sm"
            />
            <button
              onClick={sendMessage}
              className="px-3 py-1 bg-blue-500 text-white rounded-lg hover:bg-blue-600 text-sm"
            >
              Send
            </button>
          </div>
        </div>
      )}

      {/* Footer */}
      <footer className="w-full bg-gray-100 text-center p-4 text-sm text-gray-500">
        © 2025 HealthGuard Prototype. For SIH Demo Only.
      </footer>
    </div>
  );
}
