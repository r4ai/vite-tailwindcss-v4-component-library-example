import { type ReactNode, useState } from "react"
import { Button } from "ui"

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
          <Button onClick={() => setCount((count) => count - 1)}>
            Decrement
          </Button>
          <Button onClick={() => setCount((count) => count + 1)}>
            Increment
          </Button>
        </div>
      </div>
    </Center>
  )
}
