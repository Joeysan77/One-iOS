import {useState, useContext, useEffect} from 'react'
import {AppContext} from '../App'
import {motion, AnimatePresence} from 'framer-motion'
import StatusBar from './StatusBar'
import NavigationBar from './NavigationBar'

export default function HomeScreen() {

    const {showHome, setShowNav} = useContext(AppContext)
    
    
    useEffect(() => {
        setShowNav(true)
    })

    return (
        <AnimatePresence>
            {showHome && (
                
                <motion.div
                initial={{opacity:0, y:309}}
                animate={{opacity:1, y:0}}
                transition={{
                   delay:.1,
                   opacity:{delay:1}
                }}
                 className="wallpaper w-full h-full fixed top-0 left-0 z-100 twhite rounded-4xl">
                 <StatusBar/>
                 <NavigationBar/>
                 </motion.div>
            )}
        </AnimatePresence>
    )
}