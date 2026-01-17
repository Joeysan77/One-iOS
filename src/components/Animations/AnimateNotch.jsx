import {AnimatePresence, motion} from 'framer-motion'
import {useState, useEffect, useContext} from 'react'
import {AppContext} from '../../App'

export function LockIcon({}) {
   
    const [shake, setShake] = useState(false)
    const {alock, setAlock} = useContext(AppContext)
    
         
    
        
    useEffect(() => {
        setTimeout(() => {
           setAlock(true)
            setTimeout(() => {
                setShake(true)
                setTimeout(() => {
                    setShake(false)
                }, 1500)
            }, 1000)
        }, 500)
    }, [])
    

    return (
        <AnimatePresence mode="wait">
             
            {alock && (
            <motion.div
             initial={{x: -50, color:'white', scale: 1, opacity:0}}
             animate={{x:0,color:'rgb(0,255,0)', scale: [1.5, 1], opacity:1}}
             transition={{ duration: .5}}
             exit={{ opacity:0, x: -50 }}
             className={` absolute top-0 right-0 mx-3 my-2.5 flex center`}>
             
             <motion.i 
             initial={{scale:1}}
             animate={{ scale:[1, 1.5,1 ]}}
             transition={{delay:1.5, duration: .7}}
             className={` far fa-lock ${shake ? 'fa-shake' : ''} `}></motion.i>
             
             </motion.div>
             )}
             
             </AnimatePresence>
    )
}