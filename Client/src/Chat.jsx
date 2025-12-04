
import React, { useState, useEffect, useRef } from "react";
import music from './music_two.mp3';

export const Chat = ({ socket, username, room }) => {
  const [currentMessage, setCurrentMessage] = useState("");
  const [messageList, setMessageList] = useState([]);

  const notificationRef = useRef(null);
  if (!notificationRef.current) notificationRef.current = new Audio(music);

  const lastMessageRef = useRef(null);

  const formatTime = (date = new Date()) => {
    let hours = date.getHours();
    const minutes = String(date.getMinutes()).padStart(2, "0");
    const ampm = hours >= 12 ? "PM" : "AM";
    hours = hours % 12;
    hours = hours ? hours : 12;
    return `${hours}:${minutes} ${ampm}`;
  };

  const sendMessage = async () => {
    if (currentMessage.trim() === "") return;

    const messageData = {
      id: Math.random().toString(36).slice(2, 9),
      room: room,
      author: username,
      message: currentMessage,
      time: formatTime()
    };

    socket.emit("send_message", messageData);
    setMessageList((list) => [...list, messageData]);
    setCurrentMessage("");
    notificationRef.current.currentTime = 0;
    notificationRef.current.play().catch(() => {});
  };

  useEffect(() => {
    const handleRecieveMsg = (data) => {
      setMessageList((list) => [...list, data]);
    };
    socket.on("recieve_msg", handleRecieveMsg);
    return () => {
      socket.off("recieve_msg", handleRecieveMsg);
    };
  }, [socket]);

  useEffect(() => {
    if (lastMessageRef.current) {
      lastMessageRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [messageList]);

  return (
    <div className="chat_container">
      <header className="chat_header">
        <h2>Welcome, {username}</h2>
        <p className="room_tag">Room: {room}</p>
      </header>

      <div className="chat_box">
        <div className="messages_wrap">
          {messageList.map((data, idx) => {
            const isYou = username === data.author;
            return (
              <div
                key={data.id || idx}
                className={`message_row ${isYou ? "you" : "other"}`}
                ref={idx === messageList.length - 1 ? lastMessageRef : null}
              >
                <div className={`bubble ${isYou ? "bubble_you" : "bubble_other"}`}>
                  <p className="bubble_text">{data.message}</p>
                  <div className="meta">
                    <span className="author">{isYou ? "You" : data.author}</span>
                    <span className="time">{data.time}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="chat_body">
          <input
            type="text"
            placeholder="Type your message"
            value={currentMessage}
            onChange={(e) => setCurrentMessage(e.target.value)}
            onKeyDown={(e) => { if (e.key === "Enter") sendMessage(); }}
            aria-label="Message"
          />
          <button onClick={sendMessage} aria-label="Send">&#9658;</button>
        </div>
      </div>
    </div>
  );
};
