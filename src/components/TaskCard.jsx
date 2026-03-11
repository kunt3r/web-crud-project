function TaskCard({ task, onDelete, onEdit, onToggleComplete }) {
  return (
    <div className="bg-white p-5 rounded-2xl shadow-md border border-slate-200">
      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className={`text-lg font-bold ${task.completed ? 'line-through text-slate-400' : ''}`}>
            {task.title}
          </h3>
          <p className={`mt-2 ${task.completed ? 'line-through text-slate-400' : 'text-slate-600'}`}>
            {task.description}
          </p>
          <p className="text-xs text-slate-400 mt-3">
            Oluşturulma: {new Date(task.createdAt).toLocaleString('tr-TR')}
          </p>
        </div>

        <span className={`text-xs px-3 py-1 rounded-full ${task.completed ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}`}>
          {task.completed ? 'Tamamlandı' : 'Bekliyor'}
        </span>
      </div>

      <div className="flex flex-wrap gap-3 mt-4">
        <button
          onClick={() => onToggleComplete(task.id)}
          className="bg-emerald-600 text-white px-4 py-2 rounded-xl hover:bg-emerald-700"
        >
          Durum Değiştir
        </button>
        <button
          onClick={() => onEdit(task)}
          className="bg-amber-500 text-white px-4 py-2 rounded-xl hover:bg-amber-600"
        >
          Düzenle
        </button>
        <button
          onClick={() => onDelete(task.id)}
          className="bg-rose-600 text-white px-4 py-2 rounded-xl hover:bg-rose-700"
        >
          Sil
        </button>
      </div>
    </div>
  )
}

export default TaskCard