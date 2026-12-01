import { useEffect, useState } from 'react'
import Badge from './components/Badge'
import Button from './components/Button'
import Card from './components/Card'
import Greeting from './components/Greeting'
import NameList from './components/NameList'

const INITIAL_NAMES = ['Andi', 'Budi', 'Citra', 'Dewi', 'Eka']
const INITIAL_USER = {
  nama: 'Andi Pratama',
  email: 'andi@example.com',
}

function App() {
  const [names, setNames] = useState(INITIAL_NAMES)
  const [newName, setNewName] = useState('')
  const [selectedName, setSelectedName] = useState(null)
  const [lastEvent, setLastEvent] = useState('Belum ada aksi.')

  const [isLogin, setIsLogin] = useState(false)
  const [user, setUser] = useState(INITIAL_USER)

  useEffect(() => {
    document.title = 'Aplikasi React - Daftar Nama & Profil'
  }, [])

  const handleToggleLogin = () => {
    setIsLogin((prev) => {
      const next = !prev
      setLastEvent(`Status login diubah menjadi: ${next ? 'sudah login' : 'belum login'}.`)
      return next
    })
  }

  // Updates a single property of the user object without removing the other properties
  const handleUpdateUserField = (field, value) => {
    setUser((prevUser) => ({
      ...prevUser,
      [field]: value,
    }))
    setLastEvent(`Memperbarui properti user.${field}.`)
  }

  const handleAddName = (event) => {
    event.preventDefault()
    const trimmed = newName.trim()
    if (!trimmed) {
      setLastEvent('Nama tidak boleh kosong.')
      return
    }

    setNames((prev) => [...prev, trimmed])
    setNewName('')
    setLastEvent(`Menambahkan "${trimmed}" ke daftar.`)
  }

  const handleSelectName = (name) => {
    setSelectedName(name)
    setLastEvent(`Memilih nama "${name}".`)
  }

  const handleRemoveName = (indexToRemove, name) => {
    setNames((prev) => prev.filter((_, index) => index !== indexToRemove))
    if (selectedName === name) {
      setSelectedName(null)
    }
    setLastEvent(`Menghapus "${name}" dari daftar.`)
  }

  const handleSortNames = () => {
    setNames((prev) => [...prev].sort((a, b) => a.localeCompare(b)))
    setLastEvent('Mengurutkan daftar nama (A-Z).')
  }

  const handleResetNames = () => {
    setNames(INITIAL_NAMES)
    setSelectedName(null)
    setNewName('')
    setLastEvent('Mereset daftar ke data awal.')
  }

  const handleHelloAlert = () => {
    alert('Hello React')
    setLastEvent('Menampilkan alert "Hello React".')
  }

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 px-4 py-10">
      <div className="mx-auto w-full max-w-2xl space-y-6">
        <Greeting nama={user.nama} />

        <Card
          user={user}
          headerRight={
            <div className="flex items-center gap-2.5">
              <Badge isLogin={isLogin} />
              <Button
                variant={isLogin ? 'danger' : 'primary'}
                size="sm"
                onClick={handleToggleLogin}
              >
                {isLogin ? 'Logout' : 'Login'}
              </Button>
            </div>
          }
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label
                htmlFor="user-nama"
                className="mb-1.5 block text-xs font-medium text-slate-400"
              >
                Ubah Nama saja
              </label>
              <input
                id="user-nama"
                type="text"
                value={user.nama}
                onChange={(event) =>
                  handleUpdateUserField('nama', event.target.value)
                }
                placeholder="Nama user..."
                className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3.5 py-2 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/25"
              />
            </div>

            <div>
              <label
                htmlFor="user-email"
                className="mb-1.5 block text-xs font-medium text-slate-400"
              >
                Ubah Email saja
              </label>
              <input
                id="user-email"
                type="email"
                value={user.email}
                onChange={(event) =>
                  handleUpdateUserField('email', event.target.value)
                }
                placeholder="Email user..."
                className="w-full rounded-xl border border-slate-700 bg-slate-950/70 px-3.5 py-2 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-cyan-500 focus:ring-2 focus:ring-cyan-500/25"
              />
            </div>
          </div>
        </Card>

        <main className="rounded-2xl border border-slate-800 bg-slate-900/75 p-6 sm:p-8 shadow-2xl shadow-violet-950/30">
          <header className="mb-6 space-y-2">
            <span className="inline-flex items-center rounded-full bg-violet-500/15 px-3 py-1 text-xs font-medium text-violet-300 ring-1 ring-inset ring-violet-500/30">
              React + Tailwind CSS
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
              Daftar Nama
            </h1>
            <p className="text-sm text-slate-400">
              Menampilkan array nama dengan{' '}
              <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-violet-300">
                .map()
              </code>{' '}
              ke elemen{' '}
              <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-cyan-300">
                &lt;li&gt;
              </code>{' '}
              serta komponen{' '}
              <code className="rounded bg-slate-800 px-1.5 py-0.5 font-mono text-xs text-violet-300">
                Button
              </code>{' '}
              dan event handling.
            </p>
          </header>

          <form
            onSubmit={handleAddName}
            className="mb-6 flex flex-col sm:flex-row gap-3"
          >
            <input
              type="text"
              value={newName}
              onChange={(event) => setNewName(event.target.value)}
              placeholder="Masukkan nama baru..."
              aria-label="Nama baru"
              className="flex-1 rounded-xl border border-slate-700 bg-slate-950/70 px-4 py-2.5 text-sm text-slate-100 placeholder-slate-500 outline-none transition focus:border-violet-500 focus:ring-2 focus:ring-violet-500/25"
            />
            <Button type="submit" variant="primary">
              Tambah Nama
            </Button>
          </form>

          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              Total: {names.length} nama
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <Button variant="primary" size="sm" onClick={handleHelloAlert}>
                Hello React
              </Button>
              <Button
                variant="secondary"
                size="sm"
                onClick={handleSortNames}
                disabled={names.length < 2}
              >
                Urutkan A-Z
              </Button>
              <Button variant="danger" size="sm" onClick={handleResetNames}>
                Reset Daftar
              </Button>
            </div>
          </div>

          <NameList
            names={names}
            selectedName={selectedName}
            onSelectName={handleSelectName}
            onRemoveName={handleRemoveName}
          />

          <footer className="mt-6 rounded-xl border border-slate-800 bg-slate-950/60 px-4 py-3 text-xs text-slate-300">
            <span className="font-semibold text-violet-300">Status Event:</span>{' '}
            {lastEvent}
          </footer>
        </main>
      </div>
    </div>
  )
}

export default App
