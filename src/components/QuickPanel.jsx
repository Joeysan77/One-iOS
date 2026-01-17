import {useState, useEffect, useContext} from 'react'
import {AppContext} from '../App'
import {motion, AnimatePresence} from 'framer-motion'
import {notifications} from './data/notification'
import Notification from './Notification'
import {useSwipeable} from 'react-swipeable'

function QuickPanel() {

    const {showQuickPanel, showNotification, setShowNotification, showPass, setShowPass, setShowQuickPanel} = useContext(AppContext)
    
    const context = useContext(AppContext)
    
    const visibleNotifications = notifications.filter((n) => {
  if (typeof n.show === 'function') return n.show(context)
  return n.show === true
})
    
    const handle = useSwipeable({
        onSwipedUp: () => {
            setShowNotification(false)
            setShowQuickPanel(false)
        }
    })

    return (
    <>
        <AnimatePresence>
            {showQuickPanel && (
                <motion.div 
                key="dark"
                initial={{ backdropFilter: 'blur(0px)'}}
                animate={{ backdropFilter: 'blur(20px)'}}
                exit={{backdropFilter:'blur(0px)'}}
                className="fixed top-0 left-0  h-full w-full black-sm z-[200]">
                   
                </motion.div>
            )}
        </AnimatePresence>
        
        <AnimatePresence mode="wait">  
            {showNotification && (
                <motion.div
                {...handle}
                key="notification"
                animate={{y:[-400,700,-200,50,0]}}
                exit={{y:-599, scale:1.5, opacity:0}}
                exitTransition={{duration:.1}}
                transition={{
                    delay:.2
                }}
                 className="fixed top-0 left-0 z-[201] py-30 h-full w-full text-white">
                    <div className="flex center">
                         <p className="text-2xl font-medium text-center ">Notification Centre</p>
                    </div>
                    
                    <div className="my-20">
                        {notifications.map((n) => {
                        
                            const shouldShow =
                            typeof n.show === 'function'
                            ? n.show(context)
                             : n.show === true

                            if (!shouldShow) return null
                        
                            return (
                            
                                <Notification
                                src={n.src}
                                source={n.source}
                                title={n.title}
                                info={n.info}
                                time={n.time}
                                onClick={() => {
                                    n.onClick(context)
                                }}
                                show= {n.show}
                                />
                             
                            )
                        })}
                        
                        <AnimatePresence>
                        {visibleNotifications.length < 1  && (
                            <motion.div
                            className ="py-20 flex center text-white/70 "
                            >
                                <p>no notifications here</p>
                            </motion.div>
                        )}
                        </AnimatePresence>
                        
                    </div>
                    
                   
                </motion.div>
            )}
        </AnimatePresence>
    </>
    )
}

export default QuickPanel;