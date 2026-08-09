export default function App() {
  const health = async () => {
    const res = await fetch('/api/health')
    const data = res.json()
    console.log(data)
  }

  return (
    <button
      onClick={health}
      className="rounded bg-blue-600 px-4 py-2 text-white"
    >
      health
    </button>
  )
}
