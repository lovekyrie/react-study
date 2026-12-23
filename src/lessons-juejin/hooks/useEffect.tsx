import { useEffect, useState } from 'react'

async function fetchData() {
  const data = await new Promise<number>((resolve) => {
    setTimeout(() => {
      resolve(666)
    }, 2000)
  })
  return data
}

export function App() {
  const [num, setNum] = useState(0)
  useEffect(() => {
    let ignore = false
    fetchData().then((data) => {
      if (!ignore)
        setNum(data)
    })
    return () => {
      ignore = true
    }
  }, [])
  // 空依赖数组让 Effect 跟随挂载执行；StrictMode 开发环境会额外执行一次设置与清理。
  // 清理函数避免前一次请求写回状态。
  return <div onClick={() => setNum(prev => prev + 1)} className="text-2xl font-bold cursor-pointer">num: {num}</div>
}

export default App
