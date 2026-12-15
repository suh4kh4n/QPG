
import { useRef, useState } from 'react'
import {
  Upload, FileText, FileImage, File,
  X, Search, Sparkles, Plus, BookOpen
} from 'lucide-react'

const supportedFormats = [
  '.pdf', '.doc', '.docx', '.ppt', '.pptx',
  '.txt', '.rtf', '.odt', '.odp',
  '.jpg', '.jpeg', '.png', '.webp',
  '.epub', '.xlsx', '.csv'
]

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function getFileIcon(file) {
  if (file.type.startsWith('image/')) return FileImage
  if (file.type.includes('pdf') || file.type.includes('word')) return FileText
  return File
}

export default function QuestionBank() {
  const fileInputRef = useRef(null)

  const [files, setFiles] = useState([])
  const [isDragging, setIsDragging] = useState(false)
  const [search, setSearch] = useState('')

  function addFiles(selectedFiles) {
    const validFiles = Array.from(selectedFiles).filter((file) => {
      const extension = '.' + file.name.split('.').pop().toLowerCase()
      return supportedFormats.includes(extension)
    })

    setFiles((previous) => {
      const newFiles = validFiles.filter(
        (file) => !previous.some(
          (existing) =>
            existing.name === file.name &&
            existing.size === file.size
        )
      )

      return [
        ...previous,
        ...newFiles.map((file) => ({
          id: crypto.randomUUID(),
          file,
        })),
      ]
    })
  }

  function removeFile(id) {
    setFiles((previous) =>
      previous.filter((item) => item.id !== id)
    )
  }

  function handleDrop(e) {
    e.preventDefault()
    setIsDragging(false)
    addFiles(e.dataTransfer.files)
  }

  const filteredFiles = files.filter((item) =>
    item.file.name.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <div className="p-8 space-y-6">

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">
            Question Bank
          </h1>
          <p className="text-gray-500 mt-1">
            Import, organise and manage academic questions.
          </p>
        </div>

        <button
          onClick={() => fileInputRef.current?.click()}
          className="flex items-center gap-2 bg-teal-700 text-white px-4 py-2.5 rounded-lg hover:bg-teal-800"
        >
          <Plus size={18} />
          Upload Material
        </button>
      </div>

      {/* File upload area */}
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={() => fileInputRef.current?.click()}
        className={`border-2 border-dashed rounded-xl p-10 text-center cursor-pointer transition-colors ${
          isDragging
            ? 'border-teal-600 bg-teal-50'
            : 'border-gray-300 bg-white hover:border-teal-500'
        }`}
      >
        <div className="bg-teal-50 text-teal-700 rounded-full w-14 h-14 flex items-center justify-center mx-auto">
          <Upload size={26} />
        </div>

        <h2 className="font-semibold text-gray-800 mt-4">
          Upload your academic material
        </h2>

        <p className="text-sm text-gray-500 mt-2">
          Drag and drop files here, or click to browse.
        </p>

        <p className="text-xs text-gray-400 mt-3">
          PDF, Word, PowerPoint, EPUB, images, spreadsheets and text files
        </p>

        <input
          ref={fileInputRef}
          type="file"
          multiple
          accept={supportedFormats.join(',')}
          className="hidden"
          onChange={(e) => {
            addFiles(e.target.files)
            e.target.value = ''
          }}
        />
      </div>

      {/* Uploaded files */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 space-y-5">

        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-gray-800">
              Uploaded Material
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              {files.length} file(s) selected
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 border border-gray-200 rounded-lg px-3 py-2 max-w-md">
          <Search size={18} className="text-gray-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search uploaded files..."
            className="outline-none text-sm w-full"
          />
        </div>

        {filteredFiles.length === 0 ? (
          <div className="text-center py-10">
            <BookOpen size={34} className="mx-auto text-gray-300" />
            <p className="text-gray-600 font-medium mt-3">
              {files.length === 0
                ? 'No files uploaded yet'
                : 'No matching files'}
            </p>
            <p className="text-sm text-gray-400 mt-1">
              Select academic material to get started.
            </p>
          </div>
        ) : (
          <div className="divide-y divide-gray-100">
            {filteredFiles.map((item) => {
              const Icon = getFileIcon(item.file)

              return (
                <div
                  key={item.id}
                  className="flex items-center justify-between py-4 gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="bg-gray-100 text-gray-600 p-3 rounded-lg">
                      <Icon size={21} />
                    </div>

                    <div className="min-w-0">
                      <p className="text-sm font-medium text-gray-800 truncate">
                        {item.file.name}
                      </p>
                      <p className="text-xs text-gray-400 mt-1">
                        {formatSize(item.file.size)}
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => removeFile(item.id)}
                    className="text-gray-400 hover:text-red-600 p-2"
                    title="Remove file"
                  >
                    <X size={18} />
                  </button>
                </div>
              )
            })}
          </div>
        )}

        <div className="border-t border-gray-100 pt-5">
          <button
            disabled={files.length === 0}
            onClick={() => alert('File processing will be connected to the backend in a later step.')}
            className="flex items-center justify-center gap-2 w-full bg-teal-700 text-white py-3 rounded-lg hover:bg-teal-800 disabled:opacity-40 disabled:cursor-not-allowed"
          >
            <Sparkles size={18} />
            Extract Questions
          </button>

          <p className="text-xs text-center text-gray-400 mt-3">
            AI extraction and processing will be enabled after backend integration.
          </p>
        </div>
      </div>
    </div>
  )
}
