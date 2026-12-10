
import { readClip, writeClip } from "../adapter/desktopAdapter";

let lastreadClip = ""
let suppressedClipcall : string | null = null

export const remoteCall = async (text : string) : Promise<void> =>{
    suppressedClipcall = text
    lastreadClip = text
    await writeClip(text)
}

export const ClipWatcher = async (): Promise<boolean> =>{
    const current =await readClip()
    if( current === lastreadClip){
        return false
    }

    if(current === suppressedClipcall){
        lastreadClip = current
        suppressedClipcall = null
        return false
    }
    
        lastreadClip = current
        console.log("change detected: " ,current)
        return true
    
}

  
