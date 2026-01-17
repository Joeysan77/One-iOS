import {useState, useEffect, useContext} from 'react'
import {StatusTime} from './Times'
import Battery from './Battery'
import Network from './Network'
import {AppContext} from '../App'
import {motion} from 'framer-motion'
import {useSwipeable} from 'react-swipeable'


function StatusBar() {

    const {showPass, setShowQuickPanel, setShowNotification} = useContext(AppContext)
    const handlers = useSwipeable({
        onSwipedDown: () => {
            setShowQuickPanel(true)
            setShowNotification(true)
        },
        preventScrollOnSwipe: true,
        trackTouch: true,

        delta: 10
    })
       
    return (
        <motion.div 
        {...handlers}
        animate={{y: showPass ? -50 : 0, opacity: showPass ? 0 :1 }}
        className="py-5 pb-20  w90 flex between v-center z-40">
            
            <div>
                <StatusTime/>
            </div>
            
            <div className="flex gap-3 v-center">
                <Network/>
                <Battery/>
            </div>
            
        </motion.div>
    )
}

export default StatusBar;