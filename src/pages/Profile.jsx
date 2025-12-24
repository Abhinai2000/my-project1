import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("auth"); // clear login state
    navigate("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6 flex flex-col min-h-[560px]">
        
        {/* Header */}
        <h1 className="text-xl font-semibold text-gray-900 mb-6">
          Account Settings
        </h1>

        {/* Profile Info */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 rounded-full bg-gray-200 flex items-center justify-center text-sm text-gray-500">
            Photo
          </div>

          <div>
            <p className="font-semibold text-gray-900">Marry Doe</p>
            <p className="text-sm text-gray-500">marry@example.com</p>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-200 mb-4" />

        {/* Description */}
        <p className="text-sm text-gray-600 leading-relaxed">
          Welcome to your account settings. You can manage your profile details here.
        </p>

        {/* Spacer */}
        <div className="flex-1" />

        {/* Logout Button */}
        <button
          onClick={handleLogout}
          className="w-full bg-red-500 text-white py-3 rounded-lg
                     hover:bg-red-600 transition
                     focus:outline-none focus:ring-2 focus:ring-red-300"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Profile;
