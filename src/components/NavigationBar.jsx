import {AppContext} from '../App'
import {useState, useEffect, useContext}  from 'react'
import {motion, AnimatePresence} from 'framer-motion'

function NavigationBar() {

    const {showNav} = useContext(AppContext)

    return (
        <AnimatePresence>
            {showNav && (
                <div className="flex between v-center fixed bottom-0 left-0 black-md w-full px-10 py-1">
                    
                    
                    <Button 
                    icon='fa-bars'
                    />
                    
                    <Button 
                    icon='fa-square'
                    />
                    
                    <Button 
                    icon='fa-chevron-right'
                    />
                    
                </div>
            )}
        </AnimatePresence>
    )
}

export default NavigationBar;

function Button({icon}) {
    return (
        <motion.div
        whileTap={{scale:.8}}
         className={` py-1.5 px-10 rounded-full  awhite-sm text-lg text-white/60 atwhite `}>
            <i className={`${icon} far `}></i>
        </motion.div>
    )
}