import { useState, useEffect } from 'react'

function TaskForm({ onSubmit, editingTask, onCancel }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title)
      setDescription(editingTask.description)
    } else {
      setTitle('')
      setDescription('')
    }
  }, [editingTask])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim() || !description.trim()) return

    onSubmit({ title: title.trim(), description: description.trim() })

    if (!editingTask) {
      setTitle('')
      setDescription('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded-2xl shadow-md space-y-4">
      <h2 className="text-xl font-bold">
        {editingTask ? 'Görevi Düzenle' : 'Yeni Görev Oluştur'}
      </h2>

      <div>
        <label className="block mb-1 font-medium">Başlık</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded-xl px-4 py-2"
          placeholder="Görev başlığı"
        />
      </div>

      <div>
        <label className="block mb-1 font-medium">Açıklama</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          className="w-full border rounded-xl px-4 py-2"
          rows="4"
          placeholder="Görev açıklaması"
        />
      </div>

      <div className="flex gap-3">
        <button
          type="submit"
          className="bg-blue-600 text-white px-5 py-2.5 rounded-xl hover:bg-blue-700 transition"
        >
          {editingTask ? 'Değişiklikleri Kaydet' : 'Görevi Ekle'}
        </button>

        {editingTask && (
          <button
            type="button"
            onClick={onCancel}
            className="bg-slate-300 px-4 py-2 rounded-xl hover:bg-slate-400 transition"
          >
            Vazgeç
          </button>
        )}
      </div>
    </form>
  )
}

export default TaskForm