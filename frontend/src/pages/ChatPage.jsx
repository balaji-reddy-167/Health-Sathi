import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { io } from "socket.io-client";
import axios from "axios";

const socket = io("http://localhost:5000");

const ChatPage = () => {
  const { appointmentId } = useParams();
  const user = JSON.parse(localStorage.getItem("user"));

  const [messages, setMessages] = useState([]);
  const [text, setText] = useState("");

  // Join room
  useEffect(() => {
    socket.emit("joinRoom", appointmentId);

    fetchMessages();
  }, [appointmentId]);

  // Receive message
  useEffect(() => {
    socket.on("receiveMessage", (message) => {
      setMessages((prev) => [...prev, message]);
    });

    return () => socket.off("receiveMessage");
  }, []);

  const fetchMessages = async () => {
    const res = await axios.get(
      `http://localhost:5000/api/messages/${appointmentId}`
    );
    setMessages(res.data);
  };

  const sendMessage = async () => {
    if (!text.trim()) return;

    const messageData = {
      appointmentId,
      sender: user.id,
      receiver: "", // backend determines this
      text,
    };

    socket.emit("sendMessage", messageData);
    setText("");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Chat</h2>

      <div style={{ height: "400px", overflowY: "scroll", border: "1px solid #ccc", padding: "10px" }}>
        {messages.map((msg, index) => (
          <div
            key={index}
            style={{
              textAlign: msg.sender === user.id ? "right" : "left",
              marginBottom: "10px",
            }}
          >
            <span
              style={{
                background: msg.sender === user.id ? "#4CAF50" : "#ddd",
                padding: "8px",
                borderRadius: "10px",
                display: "inline-block",
              }}
            >
              {msg.text}
            </span>
          </div>
        ))}
      </div>

      <div style={{ marginTop: "10px" }}>
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Type message..."
          style={{ width: "80%", padding: "8px" }}
        />
        <button onClick={sendMessage} style={{ padding: "8px 12px" }}>
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatPage;
