
import { Link } from 'react-router-dom'
import { useState } from 'react'

function Registration() {
    const [name, setName] = useState("")
const [email, setEmail] = useState("")
const [password, setPassword] = useState("")
const [confirmPassword, setConfirmPassword] = useState("")
const [message, setMessage] = useState("")

function handleSubmit(e) {

  e.preventDefault()

  if (password !== confirmPassword) {
    setMessage("Passwords do not match")

    return
  }

  setMessage("Registration successful!")

}
  
return (
  <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4 py-8">
    <div className="bg-white w-full max-w-md p-8 rounded-2xl shadow-lg">

      <h1 className="text-3xl font-bold text-center mb-2">
        Create Account
      </h1>

      <p className="text-gray-500 text-center mb-8">
        Register to get started
      </p>

      <form onSubmit={handleSubmit} className="space-y-5">

        <div>
          <label className="block mb-2 font-medium">Full Name</label>
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Email Address</label>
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
          <label className="block mb-2 font-medium">Password</label>
          <input
            type="password"
            placeholder="Create a password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <div>
          <label className="block mb-2 font-medium">Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-3 rounded-lg font-semibold hover:bg-indigo-700 transition"
        >
          Create Account
        </button>

      </form>

      <p className="text-center mt-6 text-gray-600">{message}</p>

      <p className="text-center mt-4 text-gray-600">
        Already have an account?
        <Link to="/login" className="text-indigo-600 font-semibold ml-1">
          Login
        </Link>
      </p>

    </div>
  </div>
)
}

export default Registration;
