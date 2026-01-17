import {motion, AnimatePresence} from 'framer-motion'
import {useState, useEffect, useContext} from 'react' 
import {LockIcon} from './Animations/AnimateNotch'
import {AppContext} from '../App'
import useLongPress from './Hooks/useLongPress'

function Notch() {


    const {notchInitial, notchAnimate, setNotchAnimate, unlocked} = useContext(AppContext)
    const notchAnimations = {
        
        launch: {
            scale: [1, 1.2, 1, 1.3, 1.1, 1],
            transition:{delay:.3}
        },
        
        preLaunch: {
            scale:1
        },
        
        unlocked: {
            scale:[1,1.2,1,0.98,1], 
            background:['#000', '#222', '#000']
        },
        
        expand: {
            height: 70,
            width:['30%', '90%'],
            marginLeft:['35%', '5%']
            
        }
        
        
        
    }
    
    
    const handle = useLongPress(() => {
        if (unlocked) {
            setNotchAnimate('expand')
        }
        
    }, {delay:600})
    
    
    return (
        <motion.div
        variants={notchAnimations}
        initial={notchInitial}
        animate={notchAnimate}
        {...handle}
         className="fixed top-0 z-[1000] w30 my-4 h-9 black rounded-full active:scale-x-110 ">
         
         <LockIcon/>
        
        </motion.div>
        
        
        
    )
}

export default Notch;