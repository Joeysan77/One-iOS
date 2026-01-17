import {AnimatePresence} from 'framer-motion'



function Notification({src, source, title, info, time, onClick, show}) {
    return (
    <AnimatePresence>
        {show && (
        <div
        onClick={() => {
            setTimeout(() => {
                onClick()
            }, 300)
        }}
         className="w90 py-5 rounded-2xl backdrop-blur-xl white-sm awhite-xs shadow flex v-center around gap-2 px-2 relative">
         
            <div>
                <img src={src} alt="" className="w-12 h-12 rounded-xl"/>
            </div>
            
            <div>
                <p className="text-xs font-semibold ">{source}</p>
                <p className=" font-medium">{title}</p>
                <p className="text-sm text-white/70">{info}</p>
                
            </div>
            
            <div className="flex flex-col flex-start text-white/60 text-sm absolute top-0 right-0 m-3">
                <p>{time}</p>
            </div>
            
        </div>
        )}
        </AnimatePresence>
    )
}

export default Notification;