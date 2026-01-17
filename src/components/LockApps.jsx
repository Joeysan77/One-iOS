import {motion} from 'framer-motion'
import {useState, useContext} from 'react'
import {AppContext} from '../App'

export default function LockApps({pass}) {

    const [scale, setScale] = useState('none')
    const {showPass, unlocked} = useContext(AppContext)

    return (
        <motion.div
        initial={{scale:2}}
        animate={{scale: unlocked ? 3 : showPass ? 3 : 1}}
         className="fixed bottom-0 my-5 w-full">
            <div className="w-full px-3 flex between">
                
                <App
                icon="fa-flashlight -rotate-90"
                scale = {scale === 'flash'}
                onClick={() => {
                    setScale('flash')
                    setTimeout(() => {
                        setScale('none')
                    }, 1500)
                }}
                />
                
                <App
                icon="fa-camera"
                scale = {scale === 'cam'}
                onClick={() => {
                    setScale('cam')
                    setTimeout(() => {
                        setScale('none')
                    }, 1500)
                }}
                />
                
            </div>
        </motion.div>
    )
}

function App({icon, onClick,scale}) {

  

    return (
        <div className="relative h-13 w-13">
            <div
             onClick={onClick}
             className="backdrop-blur-lg white-xs flex center h-13 w-13 rounded-full relative overflow-hidden z-10 active:scale-[110%] awhite-sm">
                <i className={`fas ${icon} twhite-lg text-xl z-10`}></i>
                <motion.div
                initial={{rotate: 0}}
                animate={{rotate: 720, opacity: [0.15, .25,1,.75,50]}}
                transition={{ duration: 30}}
                 className="w-full h-full border-l bwhite rounded-full absolute z-10"></motion.div>
                <motion.div
                initial={{rotate: 0}}
                animate={{rotate: -720, opacity: [0.15, .05,.1,.75,50, .20]}}
                transition={{ duration: 30}}
                 className="w-full h-full border-r bwhite rounded-full absolute"></motion.div>
                 
                 
            </div>
            
            <motion.div
             initial={{opacity:0, scale:1}}
             animate={{opacity: scale ? 1 : 0, scale: scale ? [8,8.5,8,7.5,8,9,8,7,8] : 1}}
             transition={{duration:.3 ,
             opacity:{duration:1}
             }}
             className={`absolute rounded-full backdrop-blur-[2px] top-0  left-0 w-full h-full  white-sm `}>
                </motion.div>
        </div>
    )
}