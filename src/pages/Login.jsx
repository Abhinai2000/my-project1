import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      setError("All fields are required");
      return;
    }
    setError("");
    navigate("/profile");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6 flex flex-col min-h-[560px]">
        
        <div className="flex-1" />

        <div className="mb-8">
          <h1 className="text-2xl font-bold mb-4">Login to PopX</h1>

          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

          <div className="flex flex-col gap-4">
            <input
              type="email"
              placeholder="Email address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border rounded-lg px-4 py-3"
            />

            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="border rounded-lg px-4 py-3"
            />
          </div>
        </div>

        <button
          onClick={handleLogin}
          className="bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800"
        >
          Login
        </button>
      </div>
    </div>
  );
};

export default Login;
