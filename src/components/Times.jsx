import {useState, useEffect, useContext} from 'react'
import {AppContext} from '../App'
import {motion} from 'framer-motion'

export function StatusTime() {

    const [time, setTime] = useState(new Date())

    useEffect(() => {
        const interval = setInterval(() => {
            setTime(new Date())
        }, 1000);
        
        return () => {
            clearInterval(interval)
        }
        
    }, [])
    

    return (
        <div className ="text-sm font-medium">
           <p>{time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</p>
        </div>
    )
}

export function LockTime() {

    const [time, setTime] = useState(new Date())
    const [date, setDate] = useState('')
    const {showPass, unlocked} = useContext(AppContext)
    
    useEffect(() => {
  const d = new Date();
  const day = d.toLocaleDateString('en-US', { weekday: 'short' });
  const month = d.toLocaleDateString('en-US', { month: 'short' });
  const n = d.getDate();

  const ord = n > 3 && n < 21
    ? 'th'
    : ['th', 'st', 'nd', 'rd'][n % 10] || 'th';

  setDate(`${day}, ${n}${ord} ${month}`);
}, []);


    const hide = {
        animate:{
            scale:2,
            opacity:0,
            y:-110
        },
        
        hide:{
            scale:2,
            opacity:0,
            y:-110
        }
    }

    return (
        <motion.div
         variants={hide}
         animate={unlocked ? 'animate' : showPass ? 'animate' : ''}
         className="my-25 flex flex-col center">
            <div className="text-8xl flex center w-full font-semibold tsilver">
                <p>
                {time.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit',  }).replace(/AM|PM/, "")} </p>
            </div>
            
            <div className="text-xl my-2">
                <p>{date}</p>
            </div>
        </motion.div>
    )
}