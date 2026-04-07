export interface Position {
  x: number;
  y: number;
}
export type Module = {
  id: string
  name: string
  status: 'active' | 'inactive' | 'maintenance' | 'enabled' | 'disabled'
  lastUpdated: string
  infoUrl: string
  version: string
  position?: Position
  metrics?: {
    cpu: number
    memory: number
    requests: number
  }
}
export interface ModuleResponse {
  success: boolean;
  lastrow: Module[];
  error?: string;
}
export type User = {
  id: string
  name: string
  email: string
  avatar?: string
}

export type Notification = {
  id: string
  type: 'success' | 'error' | 'info' | 'warning'
  message: string
  timestamp: Date
  read: boolean
}

declare global {
  interface Window {
    Android?: {
      getDeviceIP?: () => string;
      getRuntimeInfo?: () => string;
      getWifiInfo?:() => any;
      getServer?:() => string;
      tabSessiionAndroid?:()=>string;
    };
  }
}