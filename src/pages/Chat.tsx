import { useEffect, useState, useRef } from "react";
import { api } from "../api";
import { useNavigate } from "react-router-dom";

type Message = {
  id: number;
  user_id: number;
  content: string;
  timestamp: string;
};

export default function Chat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState("");
  const [ws, setWs] = useState<WebSocket | null>(null);
  const [connected, setConnected] = useState(false);
  const navigate = useNavigate();
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    if (!token) {
      navigate("/login");
      return;
    }

    // Pega últimas mensagens da API com token
    api.get("/messages", {
      headers: { Authorization: `Bearer ${token}` }
    })
      .then((res) => setMessages(res.data.reverse())) // exibir da mais antiga para nova
      .catch((err) => {
        console.error(err);
        if (err.response?.status === 401) navigate("/login");
      });

    // Conecta WebSocket
    const socket = new WebSocket(`ws://127.0.0.1:8000/ws?token=${token}`);

    socket.onopen = () => {
      console.log("WebSocket conectado");
      setConnected(true);
    };

    socket.onmessage = (event) => {
      try {
        const msg: Message = JSON.parse(event.data);
        setMessages((prev) => [...prev, msg]);
      } catch (err) {
        console.error("Erro ao parsear mensagem:", err);
      }
    };

    socket.onclose = () => {
      console.log("WebSocket desconectado");
      setConnected(false);
    };

    socket.onerror = (err) => {
      console.error("WebSocket error:", err);
      setConnected(false);
    };

    setWs(socket);
    return () => socket.close();
  }, [navigate, token]);

  useEffect(() => {
    // Scroll automático para a última mensagem
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages]);

  const sendMessage = () => {
    if (!ws || !input.trim()) return;
    ws.send(JSON.stringify({ content: input }));
    setInput("");
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-white">
      {/* Status do WebSocket */}
      <div className={`p-2 text-center text-sm ${connected ? "bg-green-600" : "bg-red-600"}`}>
        {connected ? "Conectado" : "Desconectado"}
      </div>

      {/* Mensagens */}
      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto p-4 space-y-3 scrollbar-thin scrollbar-thumb-gray-700 scrollbar-track-gray-800"
      >
        {messages.map((msg) => {
          const isMe = token && msg.user_id.toString() === parseJwt(token).sub; // opcional: identificar mensagens do usuário
          return (
            <div
              key={msg.id}
              className={`p-3 rounded max-w-[80%] break-words ${
                isMe ? "bg-blue-600 self-end text-white" : "bg-gray-700 self-start"
              }`}
            >
              {!isMe && <span className="font-bold">User {msg.user_id}: </span>}
              {msg.content}
              <div className="text-xs text-gray-300 mt-1 text-right">
                {new Date(msg.timestamp).toLocaleTimeString()}
              </div>
            </div>
          );
        })}
      </div>

      {/* Input */}
      <div className="flex p-4 bg-gray-800">
        <input
          className="flex-1 p-3 rounded-l bg-gray-700 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
          placeholder="Digite sua mensagem..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button
          className="bg-blue-500 px-6 py-3 rounded-r hover:bg-blue-600 transition"
          onClick={sendMessage}
        >
          Enviar
        </button>
      </div>
    </div>
  );
}

// Função simples para decodificar JWT e obter sub
function parseJwt(token: string) {
  try {
    const base64Url = token.split(".")[1];
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(window.atob(base64));
  } catch {
    return { sub: "" };
  }
}
