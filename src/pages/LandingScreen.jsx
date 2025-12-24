import { useNavigate } from "react-router-dom";

const LandingScreen = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6 flex flex-col min-h-[560px]">
        
        <div className="flex-1" />

        <div className="mb-10">
          <h1 className="text-2xl font-bold mb-3">Welcome to PopX</h1>
          <p className="text-sm text-gray-600">
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <button
            onClick={() => navigate("/register")}
            className="bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800"
          >
            Create Account
          </button>

          <button
            onClick={() => navigate("/login")}
            className="bg-blue-100 text-blue-700 py-3 rounded-lg hover:bg-blue-200"
          >
            Already Registered? Login
          </button>
        </div>
      </div>
    </div>
  );
};

export default LandingScreen;
