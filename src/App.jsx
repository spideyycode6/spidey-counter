import { useState } from 'react';

export const App = () => {
  const [num, setNum] = useState(0);

  function increase() {
    setNum(num => num + 1);
  }
  function decrease() {

    setNum(num => (num > 0 ? num-1 : 0));
  }
  function reset() {
    setNum(num => 0);
  }
  return (
    <div className='w-full h-screen flex flex-col items-center justify-center'>
      <div className='flex flex-col gap-10 items-center'>
        <h1 className='font-semibold text-3xl capitalize '>🕷️spidey counter</h1>
        <h1 className='text-3xl font-semibold border-4 flex items-center justify-center  w-[200px] h-[200px] rounded-full'>🕸️{num}</h1>
        <div className='btns'>
          <button className='btn ml-2' onClick={increase} disabled={num === 10}>+🕸️WebShot</button>
          <button className='btn ml-2' onClick={decrease} disabled={num === 0}>-🕸️WebShot</button>
          <button className='btn ml-2' onClick={reset} disabled={num === 0}>reset</button>
        </div>
      </div>
    </div>
  )
}
export default App