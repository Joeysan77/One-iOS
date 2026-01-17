import { Routes, Route } from "react-router-dom";
import LockScreen from "./pages/LockScreen";
import './index.css'
import Notch from './components/Notch'
import {useContext, createContext, useState, useEffect} from 'react'
import QuickPanel from './components/QuickPanel'

export const AppContext= createContext(null)


function App() {

  const [alock, setAlock] = useState(false)
  const [percent, setPercent] = useState(0)
  const [charge, setCharge] = useState(false)
  const [showPass, setShowPass] = useState(false)
  const [password, setPassword] = useState('2026')
  const [showHome, setShowHome] = useState(false)
  const [unlocked, setUnlocked] = useState(false)
  const [notchInitial, setNotchInitial] = useState('preLaunch')
  const [notchAnimate, setNotchAnimate] = useState('launch')
  const [showNav, setShowNav] = useState(false)
  const [showQuickPanel, setShowQuickPanel] = useState(false)
  const [showNotification, setShowNotification] = useState(false)
    
    useEffect(() => {
        
        
        navigator.getBattery().then(battery => { 
        setPercent(Math.floor(battery.level * 100 ))
        setCharge(battery.charging)
        
        const handleChargingChange = () => {
            setCharge(battery.charging)
        }
        const handleLevelChange = () => {
            setPercent(Math.floor(battery.level * 100))
        }
        
        
        
        battery.addEventListener('chargingchange', handleChargingChange)
        battery.addEventListener('levelchange' , handleLevelChange)        
        
        return () => {
            battery.removeEventListener('chargingchange', handleChargingChange)
            battery.removeEventListener('levelchange', handleLevelChange)
        }
});
        
        
    }, [])

  return (
  <>
  <AppContext.Provider value={{alock, setAlock, charge, percent, showPass, setShowPass, password, showHome, setShowHome, unlocked, setUnlocked, notchInitial, notchAnimate, setNotchAnimate, setNotchInitial, showNav, setShowNav, showQuickPanel, setShowQuickPanel, setShowNotification, showNotification}}>
    <Notch/>
    <QuickPanel/>
    
    <Routes>
      <Route path="/" element={<LockScreen />} />
      
    </Routes>
  </AppContext.Provider>
  </>
  );
}

export default App;