// import React, { useState, useRef, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import "../styles/ChatbotPage.css";
// import { searchMovies } from "../api"; // now calls backend /api/tmdb

// export default function ChatbotPage() {
//   const navigate = useNavigate();
//   const [messages, setMessages] = useState([
//     { sender: "bot", text: "Hello! How can I help you today?" },
//   ]);
//   const [input, setInput] = useState("");
//   const containerRef = useRef(null);

//   const handleSend = async () => {
//     const text = input.trim();
//     if (!text) return;

//     // show user message
//     setMessages((prev) => [...prev, { sender: "user", text }]);
//     setInput("");

//     try {
//       // if user is asking for movies
//       if (/movie|movies|suggest|recommend|by|director|actor|genre/i.test(text)) {
//         const query = text.trim();

//         // call backend -> which talks to TMDB (smart version)
//         const data = await searchMovies(query);
//         const movies = (data.results || [])
//           .filter((m) => m.poster_path) // keep only with posters
//           .sort((a, b) => b.vote_average - a.vote_average) // sort by rating
//           .slice(0, 6); // top 6 results

//         if (movies.length === 0) {
//           setMessages((prev) => [
//             ...prev,
//             { sender: "bot", text: "No movies found 😢" },
//           ]);
//           return;
//         }

//         // 🧠 Make a summary text
//         const formattedList = movies
//           .map(
//             (m, i) =>
//               `${i + 1}. ${m.title} (${m.release_date?.slice(0, 4) || "Unknown"}) ⭐ ${
//                 m.vote_average?.toFixed(1) || "N/A"
//               }`
//           )
//           .join("\n\n");

//         // 🗣️ Send text summary first
//         setMessages((prev) => [
//           ...prev,
//           { sender: "bot", text: `Here are some movies 🎬:\n${formattedList}` },
//         ]);

//         // 🎞️ Then show posters
//         movies.forEach((m) => {
//           setMessages((prev) => [
//             ...prev,
//             {
//               sender: "bot",
//               text: (
//                 <div className="movie-card">
//                   <img
//                     src={`https://image.tmdb.org/t/p/w200${m.poster_path}`}
//                     alt={m.title}
//                   />
//                   <div>
//                     <strong>{m.title}</strong> ({m.release_date?.slice(0, 4) || "N/A"})
//                     <br />
//                     ⭐ {m.vote_average?.toFixed(1) || "N/A"}
//                   </div>
//                 </div>
//               ),
//             },
//           ]);
//         });
//         return;
//       }

//       // fallback if not movie query
//       setMessages((prev) => [
//         ...prev,
//         { sender: "bot", text: "Sorry, I didn’t understand that." },
//       ]);
//     } catch (err) {
//       console.error("Chat error:", err);
//       setMessages((prev) => [
//         ...prev,
//         { sender: "bot", text: "⚠️ Error fetching from TMDB." },
//       ]);
//     }
//   };

//   // send on Enter
//   const handleKeyDown = (e) => {
//     if (e.key === "Enter") {
//       e.preventDefault();
//       handleSend();
//     }
//   };

//   // auto-scroll
//   useEffect(() => {
//     const el = containerRef.current;
//     if (el) el.scrollTop = el.scrollHeight;
//   }, [messages]);

//   return (
//     <div className="chat-page">
//       <header className="chat-header">
//         <button className="back-btn" onClick={() => navigate(-1)}>
//           ← Back
//         </button>
//         <h2 className="chat-title">Assistant</h2>
//       </header>

//       <div className="chat-messages" ref={containerRef}>
//         {messages.map((m, i) => (
//           <div key={i} className={`message-row ${m.sender}`}>
//             <div className="bubble">{m.text}</div>
//           </div>
//         ))}
//       </div>

//       <footer className="chat-input">
//         <textarea
//           className="chat-textarea"
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           onKeyDown={handleKeyDown}
//           placeholder="Type a message..."
//         />
//         <button className="send-btn" onClick={handleSend}>
//           Send
//         </button>
//       </footer>
//     </div>
//   );
// }
import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { searchMovies } from "../api";
import "../styles/ChatbotPage.css";

export default function ChatbotPage() {
  const navigate = useNavigate();
  const [messages, setMessages] = useState([
    { sender: "bot", text: "Hello! How can I help you today?" },
  ]);
  const [input, setInput] = useState("");
  const containerRef = useRef(null);

  const handleSend = async () => {
    const text = input.trim();
    if (!text) return;

    setMessages((prev) => [...prev, { sender: "user", text }]);
    setInput("");

    try {
      if (/movie|movies|suggest|recommend|by|director|actor|genre/i.test(text)) {
        const data = await searchMovies(text);
        const movies = (data.results || [])
          .filter((m) => m.poster_path)
          .sort((a, b) => b.vote_average - a.vote_average)
          .slice(0, 6);

        if (!movies.length) {
          setMessages((p) => [...p, { sender: "bot", text: "No movies found 😢" }]);
          return;
        }

        // 🧠 Compose dynamic intro based on meta
        const meta = data.meta || {};
        let intro = "Here are some movies 🎬:";
        if (meta.type === "genre+person") {
          intro = `Here are some top-rated ${meta.genre} movies by ${meta.person} 🎥`;
        } else if (meta.type === "person") {
          intro = `Here are some movies by ${meta.person} 🎬`;
        } else if (meta.type === "genre") {
          intro = `Here are some top ${meta.genre} movies 🎭`;
        } else if (meta.type === "keyword" && meta.keyword) {
          intro = `Results related to “${meta.keyword}” 🎬`;
        }

        // 🗣️ Add intro message
        setMessages((p) => [...p, { sender: "bot", text: intro }]);

        // 🎞️ Show movie cards
        movies.forEach((m) => {
          setMessages((prev) => [
            ...prev,
            {
              sender: "bot",
              text: (
                <div className="movie-card">
                  <img
                    src={`https://image.tmdb.org/t/p/w200${m.poster_path}`}
                    alt={m.title}
                  />
                  <div>
                    <strong>{m.title}</strong> ({m.release_date?.slice(0, 4) || "N/A"})
                    <br />
                    ⭐ {m.vote_average?.toFixed(1) || "N/A"}
                  </div>
                </div>
              ),
            },
          ]);
        });
        return;
      }

      setMessages((p) => [
        ...p,
        { sender: "bot", text: "Sorry, I didn’t understand that." },
      ]);
    } catch (err) {
      console.error("Chat error:", err);
      setMessages((p) => [
        ...p,
        { sender: "bot", text: "⚠️ Error fetching from TMDB." },
      ]);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  useEffect(() => {
    const el = containerRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages]);

  return (
    <div className="chat-page">
      <header className="chat-header">
        <button className="back-btn" onClick={() => navigate(-1)}>
          ← Back
        </button>
        <h2 className="chat-title">Assistant</h2>
      </header>

      <div className="chat-messages" ref={containerRef}>
        {messages.map((m, i) => (
          <div key={i} className={`message-row ${m.sender}`}>
            <div className="bubble">{m.text}</div>
          </div>
        ))}
      </div>

      <footer className="chat-input">
        <textarea
          className="chat-textarea"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type a message..."
        />
        <button className="send-btn" onClick={handleSend}>
          Send
        </button>
      </footer>
    </div>
  );
}
