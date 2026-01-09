import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ForgotPassword() {
  const [email, setEmail] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Reset email sent to:", email);

    // Optionally save email in localStorage
    localStorage.setItem("forgotEmail", email);

    // Redirect to OTP page
    navigate("/otp");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600">
      <div className="w-full max-w-md bg-white/95 backdrop-blur-md p-10 rounded-3xl shadow-2xl">

        {/* Title */}
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-2">
          Forgot Password
        </h2>
        <p className="text-gray-500 text-center mb-6">
          Enter your email to receive a password reset link
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Email Input */}
          <div>
            <label className="block text-sm font-semibold text-gray-600 mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full rounded-xl border border-gray-300 px-4 py-2.5
                         focus:ring-2 focus:ring-purple-500 focus:border-purple-500
                         transition outline-none"
              required
            />
          </div>

          {/* Send OTP Button */}
          <button
            type="submit"
            className="w-full mt-2 bg-gradient-to-r from-purple-600 to-indigo-600
                       text-white font-bold py-3 rounded-xl hover:opacity-90
                       transition duration-300 shadow-lg"
          >
            Send OTP
          </button>
        </form>

        {/* Footer */}
        <p className="mt-6 text-gray-600 text-center">
          Remembered your password?{" "}
          <span
            onClick={() => navigate("/login")}
            className="text-purple-600 font-semibold hover:underline cursor-pointer"
          >
            Login
          </span>
        </p>
      </div>
    </div>
  );
}

export default ForgotPassword;
