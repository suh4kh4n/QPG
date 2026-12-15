
import { useState } from 'react'
import {
  BookOpen, Plus, Search, X, Pencil, Trash2,
  ListTree, ChevronDown, ChevronRight
} from 'lucide-react'

export default function Courses() {
  const [courses, setCourses] = useState([])
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')
  const [editingId, setEditingId] = useState(null)

  const [syllabuses, setSyllabuses] = useState({})
  const [selectedCourse, setSelectedCourse] = useState(null)
  const [unitName, setUnitName] = useState('')
  const [topicInputs, setTopicInputs] = useState({})

  const [formData, setFormData] = useState({
    code: '',
    name: '',
    semester: '',
    credits: '',
  })

  function handleChange(e) {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  function resetForm() {
    setFormData({
      code: '',
      name: '',
      semester: '',
      credits: '',
    })
    setEditingId(null)
    setShowForm(false)
  }

  function handleSubmit(e) {
    e.preventDefault()

    if (editingId !== null) {
      setCourses(courses.map((course) =>
        course.id === editingId
          ? { ...formData, id: editingId }
          : course
      ))
    } else {
      setCourses([...courses, {
        ...formData,
        id: Date.now(),
      }])
    }

    resetForm()
  }

  function handleEdit(course) {
    setFormData({
      code: course.code,
      name: course.name,
      semester: course.semester,
      credits: course.credits,
    })
    setEditingId(course.id)
    setShowForm(true)
  }

  function handleDelete(id) {
    if (window.confirm('Are you sure you want to delete this course?')) {
      setCourses(courses.filter((course) => course.id !== id))

      const updatedSyllabuses = { ...syllabuses }
      delete updatedSyllabuses[id]
      setSyllabuses(updatedSyllabuses)

      if (selectedCourse?.id === id) {
        setSelectedCourse(null)
      }
    }
  }

  function handleAddUnit(e) {
    e.preventDefault()

    if (!unitName.trim()) return

    const courseId = selectedCourse.id
    const newUnit = {
      id: Date.now(),
      name: unitName.trim(),
      topics: [],
    }

    setSyllabuses({
      ...syllabuses,
      [courseId]: [...(syllabuses[courseId] || []), newUnit],
    })

    setUnitName('')
  }

  function handleAddTopic(e, unitId) {
    e.preventDefault()

    const topic = (topicInputs[unitId] || '').trim()
    if (!topic) return

    const courseId = selectedCourse.id

    setSyllabuses({
      ...syllabuses,
      [courseId]: syllabuses[courseId].map((unit) =>
        unit.id === unitId
          ? { ...unit, topics: [...unit.topics, {
              id: Date.now(),
              name: topic,
            }] }
          : unit
      ),
    })

    setTopicInputs({
      ...topicInputs,
      [unitId]: '',
    })
  }

  function handleDeleteUnit(unitId) {
    if (!window.confirm('Delete this unit and all its topics?')) return

    const courseId = selectedCourse.id

    setSyllabuses({
      ...syllabuses,
      [courseId]: syllabuses[courseId].filter(
        (unit) => unit.id !== unitId
      ),
    })
  }

  function handleDeleteTopic(unitId, topicId) {
    const courseId = selectedCourse.id

    setSyllabuses({
      ...syllabuses,
      [courseId]: syllabuses[courseId].map((unit) =>
        unit.id === unitId
          ? {
              ...unit,
              topics: unit.topics.filter(
                (topic) => topic.id !== topicId
              ),
            }
          : unit
      ),
    })
  }

  const filteredCourses = courses.filter((course) =>
    `${course.code} ${course.name}`
      .toLowerCase()
      .includes(search.toLowerCase())
  )

  return (
    <div className="p-8 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Courses
          </h1>
          <p className="text-gray-500 mt-1">
            Manage courses and their syllabuses.
          </p>
        </div>

        <button
          onClick={() => {
            resetForm()
            setShowForm(true)
          }}
          className="flex items-center gap-2 bg-teal-700 text-white px-4 py-2.5 rounded-lg hover:bg-teal-800"
        >
          <Plus size={18} />
          Add Course
        </button>
      </div>

      {showForm && (
        <div className="bg-white border border-gray-200 rounded-xl p-6">
          <div className="flex justify-between items-center mb-5">
            <h2 className="font-semibold text-lg text-gray-800">
              {editingId !== null ? 'Edit Course' : 'Add New Course'}
            </h2>
            <button onClick={resetForm}>
              <X size={20} className="text-gray-500" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Course Code
              </label>
              <input
                name="code"
                value={formData.code}
                onChange={handleChange}
                placeholder="e.g. BCA301"
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Course Name
              </label>
              <input
                name="name"
                value={formData.name}
                onChange={handleChange}
                placeholder="e.g. Database Management Systems"
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Semester
              </label>
              <select
                name="semester"
                value={formData.semester}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
              >
                <option value="">Select semester</option>
                {[1, 2, 3, 4, 5, 6].map((number) => (
                  <option key={number} value={number}>
                    Semester {number}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Credits
              </label>
              <input
                name="credits"
                type="number"
                min="1"
                max="10"
                value={formData.credits}
                onChange={handleChange}
                placeholder="e.g. 4"
                required
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
              />
            </div>

            <div className="md:col-span-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={resetForm}
                className="px-4 py-2 rounded-lg border border-gray-300"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-4 py-2 rounded-lg bg-teal-700 text-white"
              >
                {editingId !== null ? 'Save Changes' : 'Save Course'}
              </button>
            </div>
          </form>
        </div>
      )}

      {selectedCourse ? (
        <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <button
                onClick={() => setSelectedCourse(null)}
                className="text-sm text-teal-700 hover:underline mb-3"
              >
                ← Back to Courses
              </button>
              <h2 className="text-xl font-bold text-gray-800">
                {selectedCourse.name}
              </h2>
              <p className="text-sm text-gray-500 mt-1">
                {selectedCourse.code} · Semester {selectedCourse.semester}
              </p>
            </div>
            <ListTree size={28} className="text-teal-700" />
          </div>

          <form onSubmit={handleAddUnit} className="flex flex-col sm:flex-row gap-3">
            <input
              value={unitName}
              onChange={(e) => setUnitName(e.target.value)}
              placeholder="Enter unit name (e.g. Unit 1 - Introduction)"
              required
              className="flex-1 border border-gray-300 rounded-lg px-3 py-2"
            />
            <button
              type="submit"
              className="flex items-center justify-center gap-2 bg-teal-700 text-white px-4 py-2 rounded-lg"
            >
              <Plus size={18} />
              Add Unit
            </button>
          </form>

          {(syllabuses[selectedCourse.id] || []).length === 0 ? (
            <div className="text-center py-12">
              <ListTree size={36} className="mx-auto text-gray-300" />
              <p className="font-medium text-gray-700 mt-3">
                No syllabus units yet
              </p>
              <p className="text-sm text-gray-500 mt-1">
                Add the first unit using the field above.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {syllabuses[selectedCourse.id].map((unit) => (
                <div key={unit.id} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-semibold text-gray-800">
                      {unit.name}
                    </h3>
                    <button
                      onClick={() => handleDeleteUnit(unit.id)}
                      className="text-red-500 hover:text-red-700"
                      title="Delete unit"
                    >
                      <Trash2 size={17} />
                    </button>
                  </div>

                  <div className="mt-3 space-y-2">
                    {unit.topics.map((topic) => (
                      <div
                        key={topic.id}
                        className="flex items-center justify-between bg-gray-50 rounded-lg px-3 py-2"
                      >
                        <span className="text-sm text-gray-700">
                          {topic.name}
                        </span>
                        <button
                          onClick={() => handleDeleteTopic(unit.id, topic.id)}
                          className="text-red-400 hover:text-red-600"
                          title="Delete topic"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                  </div>

                  <form
                    onSubmit={(e) => handleAddTopic(e, unit.id)}
                    className="flex gap-2 mt-4"
                  >
                    <input
                      value={topicInputs[unit.id] || ''}
                      onChange={(e) => setTopicInputs({
                        ...topicInputs,
                        [unit.id]: e.target.value,
                      })}
                      placeholder="Add a topic..."
                      className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm"
                    />
                    <button
                      type="submit"
                      className="px-3 py-2 text-sm bg-gray-100 hover:bg-gray-200 rounded-lg"
                    >
                      Add Topic
                    </button>
                  </form>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="bg-white border border-gray-200 rounded-xl p-5">
          <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-3 py-2 max-w-md">
            <Search size={18} className="text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search courses..."
              className="outline-none text-sm w-full"
            />
          </div>

          {filteredCourses.length === 0 ? (
            <div className="text-center py-16">
              <BookOpen size={36} className="mx-auto text-gray-300" />
              <h3 className="font-semibold text-gray-700 mt-4">
                {courses.length === 0 ? 'No courses yet' : 'No matching courses'}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                {courses.length === 0
                  ? 'Add a course to get started.'
                  : 'Try a different search term.'}
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto mt-5">
              <table className="w-full text-left text-sm">
                <thead>
                  <tr className="border-b border-gray-200 text-gray-500">
                    <th className="py-3 px-3">Course Code</th>
                    <th className="py-3 px-3">Course Name</th>
                    <th className="py-3 px-3">Semester</th>
                    <th className="py-3 px-3">Credits</th>
                    <th className="py-3 px-3">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {filteredCourses.map((course) => (
                    <tr key={course.id} className="border-b border-gray-100 text-gray-700">
                      <td className="py-3 px-3 font-medium">{course.code}</td>
                      <td className="py-3 px-3">{course.name}</td>
                      <td className="py-3 px-3">{course.semester}</td>
                      <td className="py-3 px-3">{course.credits}</td>
                      <td className="py-3 px-3">
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => setSelectedCourse(course)}
                            title="Manage syllabus"
                            className="text-teal-700 hover:text-teal-900"
                          >
                            <ListTree size={18} />
                          </button>
                          <button
                            onClick={() => handleEdit(course)}
                            title="Edit course"
                            className="text-blue-600 hover:text-blue-800"
                          >
                            <Pencil size={17} />
                          </button>
                          <button
                            onClick={() => handleDelete(course.id)}
                            title="Delete course"
                            className="text-red-600 hover:text-red-800"
                          >
                            <Trash2 size={17} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
