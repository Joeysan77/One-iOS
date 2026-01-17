import {useState, useEffect, useContext} from 'react'
import {motion, AnimatePresence} from 'framer-motion'
import {buttons} from './data'
import {AppContext} from '../App'
import {useSwipeable} from 'react-swipeable'

function PassScreen({show}) {

    
    const {password, showPass, setShowPass, setShowHome, unlocked, setUnlocked, setNotchAnimate} = useContext(AppContext)
    const [numCount, setNumCount] = useState(0)
    const [pw, setPw] = useState('')
    const [num1, setNum1] = useState('')
    const [num2, setNum2] = useState('')
    const [num3, setNum3] = useState('')
    const [num4, setNum4] = useState('')
    const [incorrect, setIncorrect] = useState(false)
    const [disabled, setDisabled] = useState(false)
    
    
    
         
    function updatePassword(num) {
        if (numCount === 0) {
            setNum1(num)
            setNumCount(1)
            setPw(prev => prev + num)
        } else if (numCount === 1) {
            setNum2(num)
            setNumCount(2)
            setPw(prev => prev + num)
        } else if (numCount === 2) {
            setNum3(num)
            setNumCount(3)
            setPw(prev => prev + num)
        } else if (numCount === 3) {
            setNum4(num)
            setNumCount(4)
            setPw(prev => prev + num)
        }
        
        
        
    }
    
    function deletePassword() {
        if (numCount === 1) {
            setNum1('')
            setNumCount(0)
            setPw('')
        } else if (numCount === 2) {
            setNum2('')
            setNumCount(1)
            setPw(prev => prev.slice(0,1))
        } else if (numCount === 3) {
            setNum3('')
            setNumCount(2)
            setPw(prev => prev.slice(0,2))
        } 
    }
    
    function incorrectPassword() {
        setIncorrect(true)
        setDisabled(true)
        setTimeout(() => {
            setIncorrect(false)
            setDisabled(false)
        }, 1500)
        setNum4('')
        setNum1('')
        setNum2('')
        setNum3('')
        setNumCount(0)
        setPw('')
        
    }
    
    useEffect(() => {
        if (numCount === 4) {
            if (pw === password) {
                setUnlocked(true)
                setTimeout(() => {
                    
                    setShowPass(false)
                    setTimeout(() => {
                        setShowHome(true)
                        setNotchAnimate('unlocked')
                    }, 1000)
                }, 500)
            } else if (pw !== password) {
                incorrectPassword()
            }
        }
    }, [numCount])
    
    
    
    return (
        <AnimatePresence>
            {show && (
                <motion.div 
                key='showpas'
                initial={{scale:1.2, opacity:0}}
                animate={{scale:1, opacity:1}}
                exit={{scale:1.5, opacity:0, y:100}}
                transition={{
                    delay:.3
                }}
                
                className="w-full h-full fixed black-sm backdrop-blur-lg top-0 z-[51] py-20">
                    
                    <motion.div
                    className ="flex center"
                    >
                        <motion.div
                        initial={{opacity:0, scale:.5}}
                        animate={{opacity:1, scale:2}}
                        transition={{
                            opacity:{delay:.7},
                            scale:{delay:.7}
                        }}
                        >
                          <AnimatePresence mode="wait">
                            {unlocked ? (
                                <motion.i 
                                key='unlock'
                                initial={{scale:.3, opacity:0}}
                                animate={{scale:1, opacity:1}}
                                transition={{
                                    delay:.2
                                }}
                                className ="fa fa-lock-open tgreen"
                                ></motion.i>
                            ) : (
                                <motion.i 
                                key='locked'
                                animate={{scale:1.1}}
                                exit={{opacity:0, scale:.4}}
                                
                                className="fa fa-lock"></motion.i>
                            )}
                            </AnimatePresence>
                        </motion.div>
                    </motion.div>
                    
                    <div className="my-20">
                        <div className="flex center mb-10">
                            <p className="text-xl font-medium">Enter Passcode</p>
                        </div>
                        <motion.div
                        animate={{ 
                        x: incorrect ? [85,-80,75,-82,82,-80,0] : 0, 
                        y: incorrect ? [-14,13,-20,23,-16,15,0] : 0
                        }}
                         className="flex center text-3xl font-bold gap-5">
                            <Num
                            num={num1}
                            />
                            
                            <Num
                            num={num2}
                            />
                            
                            <Num
                            num={num3}
                            />
                            
                            <Num
                            num={num4}
                            />
                            
                        </motion.div>
                    </div>
                    
                    
                    <div className="flex flex-col gap-5 fixed bottom-0 my-25 w-full ">
                        <div className="flex w80 between">
                            {buttons.slice(0, 3).map((b) => {
                            return (
                                <Button 
                                num={b.num}
                                text={b.text}
                                initial={b.initial}
                                disabled={disabled}
                                animate={b.animate}
                                onClick={() => {
                                    updatePassword(b.num)
                                }}
                                />
                            )
                        })}
                        </div>
                        <div className="flex w80 between">
                            {buttons.slice(3, 6).map((b) => {
                            return (
                                <Button 
                                num={b.num}
                                text={b.text}
                                initial={b.initial}
                                animate={b.animate}
                                disabled={disabled}
                                onClick={() => {
                                    updatePassword(b.num)
                                }}
                                />
                            )
                        })}
                        </div>
                        <div className="flex w80 between">
                            {buttons.slice(6, 9).map((b) => {
                            return (
                                <Button 
                                num={b.num}
                                text={b.text}
                                initial={b.initial}
                                animate={b.animate}
                                disabled={disabled}
                                onClick={() => {
                                    updatePassword(b.num)
                                }}
                                />
                            )
                        })}
                        </div>
                        <div className="flex w80 between">
                            <div className="flex center w-20 h-20 rounded-full white-sm text-3xl pointer-events-none opacity-0">
                            <i className="fa fa-delete-left"></i>
                        </div>
                        
                            {buttons.slice(9, 10).map((b) => {
                            return (
                                <Button 
                                initial={b.initial}
                                animate={b.animate}
                                num={b.num}
                                disabled={disabled}
                                text={b.text}
                                onClick={() => {
                                    updatePassword(b.num)
                                }}
                                />
                            )
                        })}
                        
                        <motion.div
                        onClick={() => {
                            deletePassword()
                        }}
                        animate={buttons[9].animate}
                         className="flex center w-20 h-20 rounded-full white-sm text-2xl awhite-xs active:scale-90">
                            <i className="fa fa-delete-left"></i>
                        </motion.div>
                        
                        </div>
                        
                        
                    </div>
                    
                </motion.div>
            )}
        </AnimatePresence>
    )
}

export default PassScreen;


function Button({ num, text, initial, animate, onClick, disabled }) {
    return (
        <motion.div
        initial={initial}
        animate={animate}
        
        onClick={onClick}
         className={`flex flex-col w-20 h-20 rounded-full white-sm center awhite-xs relative active:scale-90 ${disabled ? 'pointer-events-none' : ''}`}>
            <p className="text-3xl font-semibold">{num}</p>
            <p className="text-white/70 text-sm">{text}</p>
            <div className={`absolute top-0 left-0 z-10 w-full h-full ${disabled ? 'pointer-events-none' : ''}`}></div>
        </motion.div>
    )
}

function Num({num}) {

    const [showDot, setShowDot] = useState(false)
    
    useEffect(() => {
        if (num !== '') {
            setShowDot(true)
            setTimeout(() => {
                setShowDot(false)
            }, 1000)
        }
    }, [num])

    return (
        <div className={` ${num === '' ? ' rounded-full border border-white' : ''} flex center w-4 h-4 max-w-4 max-h-4`}>
            <AnimatePresence mode='wait'>
                {showDot  ? (
                    <motion.p
                    key='num'
                    initial={{scale:.1, opacity:0}}
                    animate={{scale:1, opacity:1}}
                    exit={{scale:.1, opacity:0}}
                    transition={{duration:.1}}
                    >{num}</motion.p>
                ) : (
                    <motion.p
                    key='dot'
                    initial={{scale:.1, opacity:0}}
                    animate={{scale:1, opacity:1}}
                    exit={{scale:.1, opacity:0}}
                    transition={{duration:.1, delay:-.1}}
                    >•</motion.p>
                )}
            </AnimatePresence>
        </div>
    )
}