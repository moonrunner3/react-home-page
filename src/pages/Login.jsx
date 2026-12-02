
import { useState } from 'react'
import { Link } from 'react-router-dom'

function Login() {

  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [message, setMessage] = useState("")

  function handleSubmit(e) {
    e.preventDefault()

    setMessage(`Email captured: ${email}`)
  }


return (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">

    <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">

      <h1 className="text-3xl font-bold text-center mb-2">
        Welcome Back
      </h1>

      <p className="text-gray-500 text-center mb-8">
        Login to your account
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label className="block mb-2 font-medium">
            Email Address
          </label>

          <input
            type="email"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">
            Password
          </label>

          <input
            type="password"
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          Login
        </button>

      </form>

      <p className="text-center mt-6 text-gray-600">
        {message}
      </p>

      <p className="text-center mt-4 text-gray-600">
        Don't have an account?

        <Link
          to="/Registration"
          className="text-indigo-600 font-semibold ml-1"
        >
          Register
        </Link>
      </p>

    </div>

  </div>
)
}

export default Login
