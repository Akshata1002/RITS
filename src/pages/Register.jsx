import { useState, useEffect } from "react";

const Register = () => {
  const [formData, setFormData] = useState({
    FirstName: "",
    LastName: "",
    ContactNumber: "",
    Email: "",
    Password: "",
  });

  useEffect(() => {
    const saved = localStorage.getItem("registerData");
    if (saved) {
      setFormData(JSON.parse(saved));
    }
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRegister = (e) => {
    e.preventDefault();
    localStorage.setItem("registerData", JSON.stringify(formData));
    alert("Registered successfully ✅");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600">
      <div className="w-full max-w-xl bg-white/95 backdrop-blur-md p-10 rounded-3xl shadow-2xl">
        
        {/* Title */}
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-2">
          Create Account
        </h2>
        <p className="text-gray-500 text-center mb-8">
          Please fill in the details to register
        </p>

        <form onSubmit={handleRegister} className="space-y-5">

          {/* First & Last Name */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">
                First Name
              </label>
              <input
                name="FirstName"
                value={formData.FirstName}
                onChange={handleChange}
                placeholder="John"
                className="w-full rounded-xl border border-gray-300 px-4 py-2.5
                           focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                           transition outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-600 mb-1">
                Last Name
              </label>
              <input
                name="LastName"
                value={formData.LastName}
                onChange={handleChange}
                placeholder="Doe"
                className="w-full rounded-xl border border-gray-300 px-4 py-2.5
                           focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                           transition outline-none"
              />
            </div>
          </div>

          {/* Contact Number */}
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">
              Contact Number
            </label>
            <input
              name="ContactNumber"
              value={formData.ContactNumber}
              onChange={handleChange}
              placeholder="+91 98765 43210"
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5
                         focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                         transition outline-none"
            />
          </div>

          {/* Email */}
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">
              Email Address
            </label>
            <input
              type="email"
              name="Email"
              value={formData.Email}
              onChange={handleChange}
              placeholder="example@email.com"
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5
                         focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                         transition outline-none"
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">
              Password
            </label>
            <input
              type="password"
              name="Password"
              value={formData.Password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5
                         focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                         transition outline-none"
            />
          </div>

          {/* Button */}
          <button
            type="submit"
            className="w-full mt-4 bg-gradient-to-r from-purple-600 to-indigo-600
                       text-white font-bold py-3 rounded-xl
                       hover:opacity-90 transition duration-300 shadow-lg"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
