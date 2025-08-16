import { promptQrCode } from "../../prompts/prompt-qrcode.js";
import prompt from "prompt";
import { handle } from "./handle.js";


export default async function createQRCode(){
  prompt.get(promptQrCode,handle)
}