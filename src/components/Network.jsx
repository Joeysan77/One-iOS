export default function Network() {
    return (
        <div className="flex v-center gap-2 mt-[2px]">
            
            <div className="flex flex-col gap-[2px]">
                
                <div className="flex gap-1 rotate-180">
                    <Pill
                    sty='h-3'
                    />
                    <Pill
                    sty='h-2'
                    />
                    <Pill
                    sty='h-1 '
                    />
                    
                </div>
                 
                <div className="flex gap-1">
                    <Pill
                    sty='h-1'
                    />
                    <Pill
                    sty='h-1'
                    />
                    <Pill
                    sty='h-1 '
                    />
                </div>
                
            </div>
            
            <div>
                <p>5G</p>
            </div>
            
        </div>
    )
}

function Pill({sty}) {
    return (
        <div className={`white w-1 ${sty} rounded`}>
            
        </div>
    )
}