'use client'

import { useState } from "react";
import { useRouter } from "next/navigation"
import Footer from "@/app/components/Footer"
import Navbar from "@/app/components/Navbar"
import apiService from "@/app/services/apiService"

export default function Login() {

  const router = useRouter();

  // Form state
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);

  // Handle form submission 
  const handleLogin = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (loading) return;

    setLoading(true)
    setErrors([])

    try {
      const response = await apiService.postWithoutToken(
        '/api/auth/login/',
        { email, password }
      )

      if (response.access) {

        localStorage.setItem("accessToken", response.access)
        localStorage.setItem("refreshToken", response.refresh)
        
         // save must_change_password
        localStorage.setItem(
          "must_change_password",
          JSON.stringify(response.must_change_password)
        )

        localStorage.setItem("role", response.role)

        if (response.role === "admin") {
          router.push('/dashboard/admin')
        } else if (response.role === "candidate") {
          router.push('/dashboard/candidate')
        } else if (response.role === "hr") {
          router.push('/dashboard/hr')
        }

      } else {
        setErrors(["Invalid login credentials"])
      }

    } catch (err: any) {
      setErrors(["Something went wrong. Please try again."])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />

      <div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">
        <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">

          <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
            Welcome Back 👋
          </h2>

          <form onSubmit={handleLogin} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Email
              </label>
              <input
                type="text"
                disabled={loading}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:bg-gray-200"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-gray-600 mb-1">
                Password
              </label>
              <input
                type="password"
                disabled={loading}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none disabled:bg-gray-200"
              />
            </div>

            {/* Errors */}
            {errors.map((error, index) => (
              <div
                key={index}
                className="p-3 bg-red-500 text-white rounded-lg text-sm"
              >
                {error}
              </div>
            ))}

            {/* Options */}
            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center space-x-2">
                <input type="checkbox" className="accent-blue-600" />
                <span className="text-gray-600">Remember me</span>
              </label>

              <a href="#" className="text-blue-600 hover:underline">
                Forgot password?
              </a>
            </div>

            {/* Button */}
            <button
              type="submit"
              disabled={loading}
              className={`w-full py-2 rounded-lg font-semibold transition duration-200 flex items-center justify-center gap-2
                ${loading 
                  ? "bg-blue-400 cursor-not-allowed" 
                  : "bg-blue-600 hover:bg-blue-700 text-white"}
              `}
            >
              {loading && (
                <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              )}
              {loading ? "Logging in..." : "Login"}
            </button>

          </form>

          <p className="text-sm text-center text-gray-500 mt-6">
            Don’t have an account?{" "}
            <a href="/auth/register" className="text-blue-600 hover:underline">
              Sign up
            </a>
          </p>

        </div>
      </div>

      <Footer/>
    </>
  )
}