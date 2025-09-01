import { type ReactNode, useState } from "react"

const Center = ({ children }: { children?: ReactNode }) => (
  <div className="grid h-full place-items-center">{children}</div>
)

export const App = () => {
  const [count, setCount] = useState(0)

  return (
    <Center>
      <div className="flex flex-col items-center gap-4">
        <div>Count: {count}</div>
        <div className="flex flex-row gap-4">
          <button
            className="border border-blue-400 p-1"
            type="button"
            onClick={() => setCount((count) => count - 1)}
          >
            Decrement
          </button>
          <button
            className="border border-red-400 p-1"
            type="button"
            onClick={() => setCount((count) => count + 1)}
          >
            Increment
          </button>
        </div>
      </div>
    </Center>
  )
}
