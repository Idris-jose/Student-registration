"use client"

import { useState, useEffect } from "react"

interface Student {
  id: string
  fullName: string
  email: string
  phoneNumber: string
  department: string
  matricNumber: string
  signatureUrl?: string
  createdAt: string
}

export default function AdminDashboard() {
  const [students, setStudents] = useState<Student[]>([])
  const [filteredStudents, setFilteredStudents] = useState<Student[]>([])
  const [searchQuery, setSearchQuery] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    fetchStudents()
  }, [])

  useEffect(() => {
    const filtered = students.filter(
      (student) =>
        student.fullName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
        student.matricNumber.toLowerCase().includes(searchQuery.toLowerCase()),
    )
    setFilteredStudents(filtered)
  }, [searchQuery, students])

  const fetchStudents = async () => {
    try {
      setIsLoading(true)
      const response = await fetch("/api/students")
      if (!response.ok) throw new Error("Failed to fetch students")
      const data = await response.json()
      setStudents(data)
      setFilteredStudents(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : "An error occurred")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-white">

      {/* HEADER */}
      <header className="bg-white border-b border-blue-100 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">

          {/* Logo + Title */}
          <div className="flex items-center gap-3">
            <img
              src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/newhorizonlogo-I3M6VXexaxw3vJs5jxQMSwk9IRpI2t.png"
              alt="New Horizons Logo"
              className="h-10 w-10 object-contain"
            />
            <div>
              <h1 className="text-xl font-bold text-blue-900">Admin Dashboard</h1>
              <p className="text-xs text-blue-600">Student Registration Management</p>
            </div>
          </div>

          {/* Back Button */}
          <a
            href="/"
            className="px-4 py-2 border border-blue-200 text-blue-900 rounded-md hover:bg-blue-50 transition text-sm"
          >
            Back to Registration
          </a>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-4 py-10">

        {/* Page Title */}
        <div className="mb-10">
          <h2 className="text-4xl font-bold text-blue-900 mb-2">Registered Students</h2>
          <p className="text-gray-600">Total registrations: {students.length}</p>

          {/* Search Input */}
          <div className="mt-6">
            <input
              type="text"
              placeholder="Search by name, email, or matric number..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full p-3 border border-blue-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:outline-none"
            />
          </div>
        </div>

        {/* ERROR */}
        {error && (
          <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-md mb-6">
            {error}
          </div>
        )}

        {/* LOADING */}
        {isLoading ? (
          <div className="p-8 text-center bg-white border border-blue-100 rounded-md shadow">
            <p className="text-gray-600">Loading students...</p>
          </div>
        ) : filteredStudents.length === 0 ? (
          <div className="p-8 text-center bg-white border border-blue-100 rounded-md shadow">
            <p className="text-gray-600">
              {searchQuery ? "No students found matching your search." : "No students registered yet."}
            </p>
          </div>
        ) : (
          /* TABLE */
          <div className="overflow-x-auto rounded-lg shadow border border-blue-100">
            <table className="w-full bg-white border-collapse">
              <thead>
                <tr className="bg-blue-100 border-b border-blue-200">
                  {["Full Name", "Email", "Phone", "Department", "Matric Number", "Registered"].map((title) => (
                    <th key={title} className="px-6 py-3 text-left text-blue-900 font-semibold text-sm">
                      {title}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filteredStudents.map((student) => (
                  <tr
                    key={student.id}
                    className="border-b border-blue-100 hover:bg-blue-50 transition"
                  >
                    <td className="px-6 py-4 text-gray-900">{student.fullName}</td>
                    <td className="px-6 py-4 text-gray-700">{student.email}</td>
                    <td className="px-6 py-4 text-gray-700">{student.phoneNumber}</td>
                    <td className="px-6 py-4 text-gray-700">{student.department}</td>
                    <td className="px-6 py-4 text-gray-700">{student.matricNumber}</td>
                    <td className="px-6 py-4 text-gray-600 text-sm">
                      {new Date(student.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </main>
    </div>
  )
}
