import { useState } from 'react'
import './App.css'
import { items } from './database'
import { useEffect, useRef } from 'react';

function App() {

  const [playerChoice, setPlayerChoice] = useState(1);
  const [compChoice, setCompChoice] = useState(2)
  const [time, setTime] = useState(3);

  const compChoiceGenerator = (choice) => {
    let num = Math.floor(Math.random() * 3) +1;
    setCompChoice(num)
    MatchDecider(num, choice)
  }

  const [compScore, setCompScore] = useState(0);
  const [playerScore, setPlayerScore] = useState(0);



  const MatchDecider = (num, choice) => {

    console.log(choice, num)

    if ((num === 1 && choice === 2) || (num === 2 && choice === 3) || (num === 3 && choice === 1)) {
      setPlayerScore(playerScore=> playerScore+1)
    }

    else if ((choice === 1 && num === 2) || (choice === 2 && num === 3) || (choice === 3 && num === 1)) {
      setCompScore(compScore=> compScore+1)
    }
    else{
      return;
    }

  }

  const onPlayerClick = (choice) => {
    startTimer(choice);
    setPlayerChoice(choice)
  }


  let timerRef = useRef();

  const startTimer = (choice) => {
    clearInterval(timerRef.current)
    timerRef.current = setInterval(() => {

      setTime((prev) => {
        if (prev > 1) return prev - 1;
        else {
          clearInterval(timerRef.current)
          compChoiceGenerator(choice);
          return 3;
        }
      })


    }, 1000);
  }





  return (
    <>
      <div className='parent'>


        <div className='player'>
          <div>
            <h1>{playerScore}</h1>
          </div>

          <img src={items[playerChoice - 1].image} alt='r' height={100} />


          <div className='choices'>
            {
              items.map(items => <button className='rockButton' onClick={() => onPlayerClick(items.id)} disabled={time < 3}>{items.name}</button>)
            }
          </div>

        </div>


        <div className='TimerBox'>{time}</div>


        <div className='computer'>

          <div>
            <h1>{compScore}</h1>
          </div>

          <div className='computer'> <img src={items[compChoice-1].image} alt='r' height={100} />
          </div>
        </div>


      </div>

    </>
  )
}

export default App
