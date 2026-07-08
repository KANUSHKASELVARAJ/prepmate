import { useState } from "react";

import AuthLayout from "../../components/layout/AuthLayout";
import Card from "../../components/common/Card";
import LoginForm from "./components/LoginForm";
import SignupForm from "./components/SignupForm";

function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <AuthLayout>
      <Card className="w-full max-w-md">
        {/* Login / Signup Toggle */}

        <div className="mb-8 flex justify-center gap-3">
          <button
            onClick={() => setIsLogin(true)}
            className={`rounded-xl px-8 py-3 font-semibold transition-all duration-300 ${
              isLogin
                ? "bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-lg shadow-pink-500/30"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Login
          </button>

          <button
            onClick={() => setIsLogin(false)}
            className={`rounded-xl px-8 py-3 font-semibold transition-all duration-300 ${
              !isLogin
                ? "bg-gradient-to-r from-pink-500 to-violet-600 text-white shadow-lg shadow-violet-500/30"
                : "text-gray-400 hover:text-white"
            }`}
          >
            Sign Up
          </button>
        </div>

        {/* Forms */}

       {isLogin ? (
  <LoginForm setIsLogin={setIsLogin} />
) : (
  <SignupForm setIsLogin={setIsLogin} />
)}
      </Card>
    </AuthLayout>
  );
}

export default AuthPage;