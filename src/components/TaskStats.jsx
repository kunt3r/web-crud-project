function TaskStats({ tasks }) {
  const total = tasks.length
  const completed = tasks.filter((task) => task.completed).length
  const pending = total - completed

  return (
    <div className="grid md:grid-cols-3 gap-4">
      <div className="bg-white p-5 rounded-2xl shadow-md">
        <p className="text-sm text-slate-500">Toplam Görev</p>
        <h3 className="text-2xl font-bold mt-2">{total}</h3>
      </div>
      <div className="bg-white p-5 rounded-2xl shadow-md">
        <p className="text-sm text-slate-500">Tamamlanan</p>
        <h3 className="text-2xl font-bold mt-2">{completed}</h3>
      </div>
      <div className="bg-white p-5 rounded-2xl shadow-md">
        <p className="text-sm text-slate-500">Bekleyen</p>
        <h3 className="text-2xl font-bold mt-2">{pending}</h3>
      </div>
    </div>
  )
}

export default TaskStats