// import React from 'react'
// import io from 'socket.io-client'
// import { useState } from 'react'
// import {Chat} from './Chat'
// import music from './music_one.wav'

// const socket = io.connect("http://localhost:1000")

// const App = () => {

//   const [username, setUsername] = useState("")
//   const [room, setRoom] = useState("")
//   const [showChat , setShowChat] = useState(false)

//   const notification = new Audio(music)

//   const joinChat = () => {
//     if(username !== "" && room !== "")
//     {
//       socket.emit("join_room",room)
//       setShowChat(true)
//       notification.play();
//     }
//   }

//   return (
//     <>
//     {
//         !showChat &&  (<div className='join_room'>

//           <h1>Join Chat</h1>

//           <input type="text"
//            placeholder='Enter your name'
//            onChange={(e) => setUsername(e.target.value)}
//            />
           
//           <input type="text"
//            placeholder='Enter chat room'
//            onChange={(e) => setRoom(e.target.value)}
//             />

//           <button onClick={joinChat}>Join</button>

//         </div>)
//     }
//     {
//       showChat && (<Chat socket={socket} username={username} room={room} />)
//     }
        

        
//     </>
//   )
// }

// export default App

// App.jsx
import React, { useState, useRef } from 'react';
import io from 'socket.io-client';
import { Chat } from './Chat';
import music from './music_one.wav';

const socket = io.connect("http://localhost:1000");

const App = () => {
  const [username, setUsername] = useState("");
  const [room, setRoom] = useState("");
  const [showChat, setShowChat] = useState(false);

  const notificationRef = useRef(null);
  if (!notificationRef.current) notificationRef.current = new Audio(music);

  const joinChat = () => {
    if (username.trim() !== "" && room.trim() !== "") {
      socket.emit("join_room", room);
      setShowChat(true);
      notificationRef.current.currentTime = 0;
      notificationRef.current.play().catch(()=>{});
    }
  };

  return (
    <>
      {!showChat && (
        <div className="join_room">
          <h1>Join Chat</h1>

          <input
            type="text"
            placeholder="Enter your name"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter chat room"
            value={room}
            onChange={(e) => setRoom(e.target.value)}
          />

          <button onClick={joinChat}>Join</button>
        </div>
      )}

      {showChat && <Chat socket={socket} username={username} room={room} />}
    </>
  );
};

export default App;
