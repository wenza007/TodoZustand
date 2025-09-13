
import './App.css'
import { ShowTodoList } from './components/todocomponents/showtodoList'
import { TodoForm } from './components/todocomponents/todoFrom'
// import CounterDec from './components/CounterDec'
// import CounterInc from './components/CounterInc'
// import CounterScore from './components/CounterScore'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <>
    <div>
      <TodoForm/>
      <ShowTodoList/>
      {/* <CounterScore />
      <CounterInc />
      <CounterDec /> */}
    </div>
    </>
  )
}

export default App
