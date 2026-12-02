import { useState } from 'react'
import PeopleTable from './components/PeopleTable.jsx'

const EMPTY_FORM = { place: '', name: '', age: '' }

export default function App() {
  const [form, setForm] = useState(EMPTY_FORM)
  const [rows, setRows] = useState([])
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm({ ...form, [name]: value })
  }

  const clearForm = () => {
    setForm(EMPTY_FORM)
    setError('')
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const place = form.place.trim()
    const name = form.name.trim()
    if (!place || !name || !form.age) {
      setError('Please fill in all fields.')
      return
    }
    setRows((prev) => [...prev, { id: Date.now(), place, name, age: form.age }])
    clearForm()
  }

  const removeRow = (id) => setRows((prev) => prev.filter((r) => r.id !== id))

  return (
    <main className="app card">
      <h1 className="title">Add People to Table</h1>
      <p className="muted subtitle">Enter Place, Name, and Age, then click Add.</p>

      <form className="people-form" onSubmit={handleSubmit} noValidate>
        <input type="text" name="place" placeholder="Place" value={form.place} onChange={handleChange} />
        <input type="text" name="name" placeholder="Name" value={form.name} onChange={handleChange} />
        <input type="number" name="age" min="0" placeholder="Age" value={form.age} onChange={handleChange} />
        <div className="form-actions">
          <button type="submit" className="btn btn-primary">
            Add
          </button>
          <button type="button" className="btn btn-outline" onClick={clearForm}>
            Clear
          </button>
        </div>
      </form>

      {error && <p className="form-error">{error}</p>}

      <PeopleTable rows={rows} onRemove={removeRow} />
    </main>
  )
}
