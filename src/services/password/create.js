import handle from "./handle.js";

export default async function createPassword(){
  const password = await handle()
  console.log(password)
}