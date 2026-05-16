import { useState } from "react";

function Assistant() {

  const [message, setMessage] = useState("");

  const [chat, setChat] = useState([
    {
      sender: "ai",
      text: "Vanakkam 👋 I am NAMMANADU AI Assistant. How can I help you today?",
    },
  ]);

  const handleSend = () => {

    if (!message.trim()) return;

    const userMessage = {
      sender: "user",
      text: message,
    };

    let aiReply = "";

    const lowerMessage = message.toLowerCase();

    if (lowerMessage.includes("scheme")) {

      aiReply =
        "You can view Tamil Nadu government schemes in the Schemes section.";

    } else if (
      lowerMessage.includes("complaint")
    ) {

      aiReply =
        "You can submit complaints through the Complaints Portal.";

    } else if (
      lowerMessage.includes("emergency")
    ) {

      aiReply =
        "For emergencies please contact local authorities immediately.";

    } else {

      aiReply =
        "I am here to help with complaints, schemes, and citizen services.";

    }

    const aiMessage = {
      sender: "ai",
      text: aiReply,
    };

    setChat([
      ...chat,
      userMessage,
      aiMessage,
    ]);

    setMessage("");
  };

  return (

    <div>

      <h1
        style={{
          color: "#ffd700",
          marginBottom: "30px",
        }}
      >
        AI Assistant
      </h1>

      {/* CHAT BOX */}

      <div
        style={{
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.08)",
          borderRadius: "20px",
          padding: "20px",
          height: "500px",
          overflowY: "auto",
          marginBottom: "20px",
        }}
      >

        {chat.map((item, index) => (

          <div
            key={index}
            style={{
              display: "flex",
              justifyContent:
                item.sender === "user"
                  ? "flex-end"
                  : "flex-start",
              marginBottom: "16px",
            }}
          >

            <div
              style={{
                background:
                  item.sender === "user"
                    ? "#ffd700"
                    : "#111",

                color:
                  item.sender === "user"
                    ? "black"
                    : "white",

                padding: "14px 18px",

                borderRadius: "16px",

                maxWidth: "70%",

                fontWeight: "500",
              }}
            >
              {item.text}
            </div>

          </div>

        ))}

      </div>

      {/* INPUT */}

      <div
        style={{
          display: "flex",
          gap: "16px",
        }}
      >

        <input
          type="text"
          placeholder="Ask something..."
          value={message}
          onChange={(e) =>
            setMessage(e.target.value)
          }
          style={{
            flex: 1,
            padding: "16px",
            borderRadius: "14px",
            border:
              "1px solid rgba(255,255,255,0.08)",
            background: "#111",
            color: "white",
            outline: "none",
          }}
        />

        <button
          onClick={handleSend}
          style={{
            padding: "16px 30px",
            borderRadius: "14px",
            border: "none",
            background: "#ffd700",
            color: "black",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Send
        </button>

      </div>

    </div>

  );
}

export default Assistant;