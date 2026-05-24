// @ts-nocheck
import { IpcHandler } from '../main/preload'

declare global {
  interface Window {
    ipc: IpcHandler & {
      invoke<T>(channel: string, ...args: unknown[]): Promise<T>;
    }
  }
}
