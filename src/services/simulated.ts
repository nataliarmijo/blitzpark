export const wait=(ms:number)=>new Promise<void>(resolve=>setTimeout(resolve,ms));
export async function simulateLoad<T>(value:T,ms=650):Promise<T>{await wait(ms);return value}
