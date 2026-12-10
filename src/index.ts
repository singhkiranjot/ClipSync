import { ClipWatcher, remoteCall } from "./watcher/desktopWatcher";

let isRunning = false

const rewiter = async () => {

    if(isRunning){return}
    isRunning = true

    try{
        const ChangeChecker = await ClipWatcher()
        if(ChangeChecker){
        await remoteCall("hahahaha")
        }
    }
    finally{
        isRunning = false
    }
}

setInterval(()=>{
    rewiter() 
 },1000)