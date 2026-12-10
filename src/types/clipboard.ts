export interface clipboardItem{
    id : string
    content : string
    format : "Text/plain"
    sourceDeviceId : string
    timestamp : number 
}

export type ConnectionStatus = "Connecting" | "Paired" | "Disconnected" 

export interface pairingDevice{
    deviceId : string
    
}
