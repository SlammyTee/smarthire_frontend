'use client'

import { useState } from "react"
import { useRouter } from "next/navigation"
import Footer from "@/app/components/Footer"
import Navbar from "@/app/components/Navbar"
import apiService from "@/app/services/apiService"

export default function Signup() {

  const router = useRouter()

  // Form state
  const [fullName, setFullName] = useState("")
  const [username, setUsername] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [confirmPassword, setConfirmPassword] = useState("")
  const [errors, setErrors] = useState<string[]>([])
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrors([])

    // ✅ Validate before API call
    if (password !== confirmPassword) {
      setErrors(["Passwords do not match"])
      return
    }

    setLoading(true)

    const formData = {
      fullName,
      username,
      email,
      password,
      confirmPassword
    }

    try {
      const response = await apiService.postWithoutToken(
        '/api/auth/register/',
        formData
      )

      if (response?.access) {
        alert("Registration successful! Please login.")
        router.push('/auth/login')
      } else {
        const tmpErrors = Object.values(response || {})
          .flat()
          .map((err: any) =>
            typeof err === "string" ? err : JSON.stringify(err)
          )

        setErrors(tmpErrors.length ? tmpErrors : ["Something went wrong"])
      }

    } catch (error) {
      console.error(error)
      setErrors(["Network error. Please try again."])
    } finally {
      setLoading(false)
    }
  }

  return (
    <>
      <Navbar />

      <div className="bg-gray-100 py-20 px-4">
        <div className="flex items-center justify-center">

          <div className="w-full max-w-md bg-white shadow-xl rounded-2xl p-8">

            <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
              Create Account 🚀
            </h2>

            <form onSubmit={handleSubmit} className="space-y-5">

              {/* Full Name */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Full Name
                </label>
                <input
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  type="text"
                  required
                  placeholder="e.g. John Doe"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Username */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Username
                </label>
                <input
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  type="text"
                  required
                  placeholder="Choose a unique username"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Email
                </label>
                <input
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  type="email"
                  required
                  placeholder="e.g. johndoe@example.com"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Password */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Password
                </label>
                <input
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  type="password"
                  required
                  minLength={8}
                  placeholder="At least 8 characters"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>

              {/* Confirm Password */}
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">
                  Confirm Password
                </label>
                <input
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  type="password"
                  required
                  minLength={8}
                  placeholder="Re-enter your password"
                  className="w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500"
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

              {/* Terms */}
              <div className="flex items-start space-x-2 text-sm">
                <input type="checkbox" required className="mt-1 accent-blue-600" />
                <span className="text-gray-600">
                  I agree to the{" "}
                  <a href="#" className="text-blue-600 hover:underline">
                    Terms & Conditions
                  </a>
                </span>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-blue-600 text-white py-2 rounded-lg font-semibold hover:bg-blue-700 disabled:opacity-50"
              >
                {loading ? "Signing up..." : "Sign up"}
              </button>
            </form>

            {/* Footer */}
            <p className="text-sm text-center text-gray-500 mt-6">
              Already have an account?{" "}
              <a href="/auth/login" className="text-blue-600 hover:underline">
                Login
              </a>
            </p>

          </div>
        </div>
      </div>

      <Footer />
    </>
  )
}