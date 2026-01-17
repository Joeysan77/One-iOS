import { useState, useContext } from 'react'
import { useSwipeable } from 'react-swipeable'
import {motion, AnimatePresence} from 'framer-motion'
import StatusBar from '../components/StatusBar'
import {LockTime} from '../components/Times'
import LockApps from '../components/LockApps'
import PassScreen from '../components/PassScreen'
import {AppContext} from '../App'
import HomeScreen from '../components/HomeScreen'


function LockScreen() {
    
    const {showPass, setShowPass, setAlock, unlocked} = useContext(AppContext)
    
    const handlers = useSwipeable({
        onSwipedUp: () => {
            setShowPass(true)
            setAlock(false)
        }
    })

    return (
    <>
        <motion.div 
        {...handlers}
        initial={{opacity:0 , y:10, scale:1.1 }}
        animate={{opacity:1, y:0, scale:1}}
        transition={{ duration:.3}}
        className="wallpaper w-full text-white h-full fixed rounded-4xl">
             
              
            <StatusBar/>
                
                <div>
                    <LockTime/>
                </div>
                
                <LockApps
                pass={showPass}
                />
                <PassScreen
                show={showPass}
                />
             
        </motion.div>
        
        <HomeScreen/>
      
    </>
    )
}

export default LockScreen;
