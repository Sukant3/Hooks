import { useState, useEffect, useRef, useReducer, useMemo } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { useCallback } from 'react'

function App() {
  const [count, setCount] = useState(0)

  const [users, setUsers] = useState([])
  useEffect(() => {
    fetch("").then(res => res.json)
      .then(data => setUsers(data))

  }, []);


  const inputRef = useRef()


  const [state, dispatch] = useReducer(reducer, { count: 0 })
  function reducer(state, action) {
    switch (action.type) {
      case "increment": return { count: state.count + 1 };
      case "decrement": return { count: state.count - 1 };
    }
  }


  // const [count1, setCount1] = useState(0)

  // const expensivevalue = useMemo(() => { console.log("Calculated"); return count * 100000 })

  const [holdings, setHoldings] = useState([
    { name: "AAPL", qty: 20, price: 190 },
    { name: "TSLA", qty: 5, price: 235 },
    { name: "BTC", qty: 0.02, price: 92000 }
  ])
  const totalPortfolioValue = useMemo(() => {
    console.log("Recalculating...");
    return holdings.reduce((sum, stock) => {
      return sum + stock.qty * stock.price;
    }, 0);
  }, [holdings]);

  const [value, setValue] = useState(0)

  const handleclick = useCallback(() => { console.log("Once Clicked") }, [])

  const [amount, setAmount] = useState(100);
  const [rate, setRate] = useState(83.2);   
  const [converted, setConverted] = useState(null);

  const convertCurrency = useCallback(() => {
    setConverted(amount * rate);
  }, [amount, rate]);




  return (
    <div className='ml-10 py-10'>
      <div className=''> UseState Hook
        <h1>{count}</h1>
        <button className='w-20 h-6  bg-blue-200' onClick={() => setCount(count + 1)}>ADD</button>
      </div>

      <div className='my-10'> UseEffect Hook
        <div>{users.length}Users Loaded</div>

      </div>


      <div> UseRef Hook <br />

        <input type="text" placeholder="Enter your Name" className=' px-4 py-2 border border-gray-300 rounded' ref={inputRef} />
        <button onClick={() => inputRef.current.focus}>
          Focus Input
        </button>
      </div>


      <div className='py-8'> UseReducer Hook <br />
        <h1>{state.count}</h1>
        <button className='w-20 h-6  bg-blue-200' onClick={() => dispatch({ type: "decrement" })}>Subtract</button>

      </div>



      <div className='py-7'> UseMemo Hook <br />
        <h2>Total Portfolio Value:</h2>
        <h1>${totalPortfolioValue.toLocaleString()}</h1>

        <button className='w-20 h-6  bg-blue-200' onClick={() => setHoldings([...holdings])}>
          Simulate
        </button>
      </div>


      <div className='py-6'> UseCallback Hook <br />
        <button className='w-15 h-6 bg-blue-200' onClick={handleclick}> Click</button>


        <h2>USD to INR Converter</h2>

      <input type="number" value={amount} onChange={(e) => setAmount(Number(e.target.value))} />

      <button onClick={convertCurrency}>
        Convert
      </button>

      {converted !== null && (
        <h3>Converted Value: Rs.{converted.toLocaleString()}</h3>
      )}
      </div>

      
    </div>
  )
}

export default App
