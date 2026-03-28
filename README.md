# ChatApp
> Real-time, room-based chat application with direct WebSocket communication 

## 🔗 Demo
<!-- Add live link or demo video here -->
<!-- Add screenshots here -->

## 📋 Description
This project is a fast, real-time chat application that allows users to join specific rooms and exchange messages instantly. It utilizes WebSockets (Socket.io) to enable seamless two-way communication without page reloads. The app is perfect for quick, temporary group conversations and features a clean UI with auto-scrolling, timestamps, and custom audio notifications for incoming and outgoing messages.

## ⚙️ Tech Stack
![React](https://img.shields.io/badge/react-%2320232a.svg?style=for-the-badge&logo=react&logoColor=%2361DAFB)
![Vite](https://img.shields.io/badge/vite-%23646CFF.svg?style=for-the-badge&logo=vite&logoColor=white)
![NodeJS](https://img.shields.io/badge/node.js-6DA55F?style=for-the-badge&logo=node.js&logoColor=white)
![Express.js](https://img.shields.io/badge/express.js-%23404d59.svg?style=for-the-badge&logo=express&logoColor=%2361DAFB)
![Socket.io](https://img.shields.io/badge/Socket.io-black?style=for-the-badge&logo=socket.io&badgeColor=010101)

## ✨ Features
- **Real-Time Communication**: Instant messaging powered by WebSockets via Socket.io.
- **Room-Based Chat**: Users can create or join isolated rooms using a shared room string.
- **Audio Notifications**: Custom sound alerts play when successfully joining a chat and when sending/receiving messages.
- **Auto-Scrolling**: The chat window automatically smooth-scrolls to the newest message for a seamless experience.
- **Message Timestamps**: Every message is accurately timestamped with localized 12-hour AM/PM formatting.
- **Visual Message Bubbles**: Distinct styles to differentiate your own messages from other users' messages in the room.

## 📁 Project Structure
- `Client/` - Frontend React application scaffolded using Vite.
  - `src/App.jsx` - Root component managing the join-room UI, state, and initial WebSocket connection.
  - `src/Chat.jsx` - The core chat interface, rendering message layouts, logic, and socket event listeners.
- `Server/` - Backend Node.js application.
  - `server.js` - Express server configuration, CORS setup, and Socket.io event controllers.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher recommended)
- npm (comes with Node.js)

### Installation
1. **Clone the repository**
   ```bash
   git clone https://github.com/kumarlalit79/Chat-App.git
   cd 2_ChatApp_MERN
   ```

2. **Setup Server**
   ```bash
   cd Server
   npm install
   node server.js
   ```
   *The server will start running on port 1000.*

3. **Setup Client**
   Open a new terminal window:
   ```bash
   cd Client
   npm install
   npm run dev
   ```
   *The Vite development server will start, exposing the UI (usually on port 5173).*

### Environment Variables
*(Currently, no `.env` file is strictly required as URL/ports are statically mapped for local development, however, these could be extracted for production)*
| Variable | Description | Example |
| -------- | ----------- | ------- |
| `PORT` | The local port the Node server runs on | `1000` |

## 🔌 API Endpoints
Because this is a real-time application using WebSockets, it utilizes **Socket.io Events** rather than standard REST API endpoints.

| Method | Route (Event) | Description |
| ------ | ------------- | ----------- |
| `Emit` | `connection` | Establishes the initial WebSocket handshake from client to server. |
| `Emit` | `join_room` | Client requests to join a specific socket room string. |
| `Emit` | `send_message` | Client sends a message payload (`author`, `message`, `room`, `time`) to the server. |
| `On` | `recieve_msg` | Server emits the received message to all other connected clients in that specific room. |
| `Emit` | `disconnect` | Fired gracefully when a user drops connection or closes the tab. |

## 👤 Author
Lalit Kumar — GitHub: kumarlalit79
