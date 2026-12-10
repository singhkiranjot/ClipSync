import clipboard from "clipboardy"
// import type { clipboardItem } from "../types/clipboard"

export const readClip = async () : Promise<string> => {
    
    return await clipboard.read()
     
}

export const writeClip = async (text : string) : Promise<void> => {
    await clipboard.write(text)
    console.log("clip changed to:" , text)

}

