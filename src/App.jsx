import { useState } from 'react';
import './App.css'

function App() {

let [counter, setCounter] = useState(0);

   return(
    <section>
      <div>
        <h1>Counter</h1>  
        <p>{counter}</p>
        {counter >= 10 && <p>🎉 Double Digits!</p>} 
      </div>
      <div>
        <button className='add' onClick={()=>
          setCounter(counter + 1)  
        }> + </button>
        <button className='add-five' onClick={()=>
          setCounter(counter + 5)  
        }> +5 </button>   
        <button className='subtract' onClick={()=>
          setCounter(counter-1)
        }> - </button>
        <button className='subtract-five' onClick={()=>
          setCounter(counter-5)
        }> -5 </button>  
        <button className='reset' onClick={()=>
          setCounter(counter - counter)
        }>Reset</button>
      </div>
    </section>
   )
}

export default App
