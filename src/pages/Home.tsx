import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/login");
  }

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      {/* Header */}
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8 gap-4">
        <h1 className="text-4xl font-bold">Dashboard</h1>
        <button
          className="bg-blue-500 px-4 py-2 rounded-lg hover:bg-blue-600 transition shadow-md"
          onClick={() => {
            localStorage.removeItem("token");
            navigate("/login");
          }}
        >
          Logout
        </button>
      </header>

      {/* Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
        <div className="bg-gray-800 p-6 rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
          <h2 className="text-lg font-semibold mb-2">Total Users</h2>
          <p className="text-3xl font-bold text-blue-400">123</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
          <h2 className="text-lg font-semibold mb-2">Active Chats</h2>
          <p className="text-3xl font-bold text-green-400">5</p>
        </div>
        <div className="bg-gray-800 p-6 rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1">
          <h2 className="text-lg font-semibold mb-2">Messages Today</h2>
          <p className="text-3xl font-bold text-yellow-400">42</p>
        </div>
      </div>

      {/* Future Sections */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-gray-800 p-6 rounded-2xl shadow-md hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-4">Recent Activity</h2>
          <p className="text-gray-300">
            Aqui você poderá acompanhar atividades recentes, gráficos e métricas do chat.
          </p>
        </div>
        <div className="bg-gray-800 p-6 rounded-2xl shadow-md hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-4">Statistics</h2>
          <p className="text-gray-300">
            Espaço reservado para futuros gráficos de uso, mensagens por hora e outras métricas.
          </p>
        </div>
      </div>
    </div>
  );
}
