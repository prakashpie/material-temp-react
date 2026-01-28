import { useState } from 'react'
import Button from './components/button/Button'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="p-8 flex flex-col gap-8 items-start">
      <h1 className="text-3xl font-bold">Material UI + Tailwind + Headless UI</h1>

      <div className="flex flex-col gap-4">
        <h2 className="text-xl font-semibold">Buttons</h2>

        <div className="flex flex-wrap gap-4 items-center">
          <Button onClick={() => setCount(c => c + 1)}>
            Filled (Default)
          </Button>

          <Button variant="outlined" onClick={() => setCount(c => c + 1)}>
            Outlined
          </Button>

          <Button variant="text" onClick={() => setCount(c => c + 1)}>
            Text
          </Button>

          <Button variant="elevated" onClick={() => setCount(c => c + 1)}>
            Elevated
          </Button>

          <Button variant="tonal" onClick={() => setCount(c => c + 1)}>
            Tonal
          </Button>
        </div>

        <div className="flex flex-wrap gap-4 items-center mt-4">
           <Button size="sm">Small</Button>
           <Button size="md">Medium</Button>
           <Button size="lg">Large</Button>
        </div>

        <div className="mt-4">
          Count: {count}
        </div>
      </div>
    </div>
  )
}

export default App
