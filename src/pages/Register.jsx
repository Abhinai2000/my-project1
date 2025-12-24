import { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    agency: "",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleRegister = () => {
    const { name, phone, email, password, agency } = form;
    if (!name || !phone || !email || !password || !agency) {
      setError("Please fill all required fields");
      return;
    }
    setError("");
    navigate("/profile");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-6 flex flex-col min-h-[620px]">
        
        <div className="flex-1" />

        <div className="mb-6">
          <h1 className="text-2xl font-bold mb-4">Create Account</h1>

          {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

          <div className="flex flex-col gap-4">
            <input name="name" placeholder="Full Name" onChange={handleChange} className="border px-4 py-3 rounded-lg" />
            <input name="phone" placeholder="Phone Number" onChange={handleChange} className="border px-4 py-3 rounded-lg" />
            <input name="email" placeholder="Email Address" onChange={handleChange} className="border px-4 py-3 rounded-lg" />
            <input name="password" type="password" placeholder="Password" onChange={handleChange} className="border px-4 py-3 rounded-lg" />
            <input name="company" placeholder="Company Name" onChange={handleChange} className="border px-4 py-3 rounded-lg" />

            {/* Agency */}
            <div>
              <p className="text-sm mb-2">Are you an Agency?</p>
              <div className="flex gap-8">
                <label className="flex items-center gap-2">
                  <input type="radio" name="agency" value="yes" onChange={handleChange} />
                  Yes
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" name="agency" value="no" onChange={handleChange} />
                  No
                </label>
              </div>
            </div>
          </div>
        </div>

        <button
          onClick={handleRegister}
          className="bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800"
        >
          Create Account
        </button>
      </div>
    </div>
  );
};

export default Register;
