import {useState, useEffect, useContext } from 'react'
import {motion, AnimatePresence} from 'framer-motion'
import {AppContext} from '../App'

function Battery() {

    const {charge, percent, showPass, unlocked} = useContext(AppContext)
 
    return (
    <>
        <motion.div
         animate={{marginLeft: charge ? 7 : 0 , scaleX: charge ? [1,1.2,1] : 1}}
         transition={{
             marginLeft:{delay:.5}
         }}
         className=" min-w-10 white-sm rounded-full flex center relative ">
            <div className="overflow-hidden flex center rounded-full absolute px-2 py-0 white-sm min-w-10">
                 <motion.p
             animate={{opacity: charge ? [1,0,1]: 1, scale: charge ? [1,1.15,1] : 1 }}
             transition={{duration:1}}
             className="font-medium z-20 flex center text-sm">{percent}
                
            </motion.p>
            
            <div className={`${percent >= 40 ? 'green' : (percent > 15 ? 'orange' : (percent < 16 ? 'red' : 'white'))} rounded-full absolute top-0 left-0 mt-[5%]  h-[90%] z-10`} style={{ width: `${percent}%` }}></div>
            
            </div>
           
            <AnimatePresence mode='wait'>
                    {charge && (
                        <motion.div
                        animate={{scale: [1, 1.5, 1, .5], x:-29}}
                        transition={{
                            x:{delay: .5}
                            
                        }}
                        exit={{x:0, scale:2, opacity:0}}
                        exitTransition={{
                            opacity:{delay:.5},
                            scale:{delay:.5},
                            x:{duration:1}
                        }}
                         className="absolute w-full h-full flex center z-30">
                            <i className="fa fa-bolt"></i>
                        </motion.div>
                    )}
                </AnimatePresence>
        </motion.div>
        
        
        <AnimatePresence>
            {charge && (
                <motion.div
                initial={{y:50, opacity:0}}
                animate={{y: unlocked ? 50 :  showPass ? 50 : 0, opacity:  unlocked ? 0 : showPass ? 0 : 1, scale:[1,1.01,1,.99]}}
                exit={{opacity:0, scale:1.2, y:50}}
                exitTransition={{
                    y:{delay:1}
                }}
                transition={{
                    scale:{repeat:Infinity, duration:1},
                    y:{duration:.5}
                }}
                 className="flex center w70 fixed left-0 bottom-0 my-20 text-20 h-15 gray-lg rounded-full overflow-hidden"  >
                    <motion.div 
                    initial={{ width:`${percent-(percent/2)}%`}}
                    animate={{width:`${percent}%`}} 
                    transition={{
                        width:{ duration: 1, type: 'ease', delay:.1} 
                    }}
                    className="gradient absolute top-0 left-0 h-full rounded-l-full" >
                        <motion.div
                         initial={{scale:1}}
                         animate={{scale:[1,1.5,1,1.5,1]}}
                         transition={{
                             scale:{delay:.5}
                         }}
                         className="text-black/60 white-lg rounded-full text-2xl h-12 w-12 flex center my-[5.5px] mx-[5.5px]">
                            <i className="fa fa-bolt"></i>
                        </motion.div>
                        
                    </motion.div>
                    <p className={` ${percent === 100 ? 'text-2xl' : 'text-3xl'} font-semibold z-10`}>{percent === 100 ? 'Fully Charged' : <p className="flex ">{percent}<p className="font-medium text-lg mt-2 ">%</p></p>}</p>
                </motion.div>
            )}
        </AnimatePresence>
     </>
    )
}

export default Battery;