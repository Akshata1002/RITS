import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Otp() {
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Dummy OTP for testing
  const DUMMY_OTP = "123456";

  // Handle input change
  const handleChange = (value, index) => {
    if (!/^\d?$/.test(value)) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    // Move focus to next input
    if (value && index < otp.length - 1) {
      document.getElementById(`otp-${index + 1}`).focus();
    }
  };

  // Handle OTP verification
  const handleVerify = (e) => {
    e.preventDefault();
    const enteredOtp = otp.join("");

    if (enteredOtp === DUMMY_OTP) {
      console.log("OTP Verified ✅");
      localStorage.setItem("otpVerified", "true");

      //  Navigate to Login page
      navigate("/");
    } else {
      setError("Invalid OTP. Please try again.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600">
      <div className="w-full max-w-md bg-white/95 backdrop-blur-md p-10 rounded-3xl shadow-2xl">

        {/* Title */}
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-2">
          Verify OTP
        </h2>
        <p className="text-gray-500 text-center mb-6">
          Enter the 6-digit code sent to your email
        </p>

        {/* OTP Form */}
        <form onSubmit={handleVerify} className="space-y-6">

          {/* OTP Inputs */}
          <div className="flex justify-between">
            {otp.map((digit, index) => (
              <input
                key={index}
                id={`otp-${index}`}
                type="text"
                maxLength="1"
                value={digit}
                onChange={(e) => handleChange(e.target.value, index)}
                className="w-14 h-14 text-center text-xl border border-gray-300 rounded-xl
                           focus:outline-none focus:ring-2 focus:ring-purple-500 transition"
              />
            ))}
          </div>

          {/* Error Message */}
          {error && (
            <p className="text-red-500 text-center font-medium">{error}</p>
          )}

          {/* Verify Button */}
          <button
            type="submit"
            className="w-full mt-2 bg-gradient-to-r from-purple-600 to-indigo-600
                       text-white font-bold py-3 rounded-xl hover:opacity-90 transition duration-300 shadow-lg"
          >
            Verify OTP
          </button>
        </form>
      </div>
    </div>
  );
}

export default Otp;
