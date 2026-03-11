export const createTask = (title, description) => ({
  id: crypto.randomUUID(),
  title,
  description,
  completed: false,
  createdAt: new Date().toISOString()
})