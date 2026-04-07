import { decode } from '../ws/decode';
import { config } from '../config';

export async function fget(url: string): Promise<any[]> {
  console.log('get request',config.httpUrl);
  const res = await fetch(`${config.httpUrl}${url}`);
  if (!res.ok) {
    throw new Error(`HTTP error! status: ${res.status}`);
  }
  return res.json();
}
export async function fpost(url: string): Promise<any[]>;
export async function fpost(url: string, body: any): Promise<any[]>;
export async function fpost(url: string, body: any, headers: Record<string, string>): Promise<any[]>;
export async function fpost(url: string, body?: any, headers?: Record<string, string>): Promise<any[]> {
  const defaultHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
    ...headers
  };
  const fetchOptions: RequestInit = {
    method: 'POST',
    headers: defaultHeaders,
    body: body ? JSON.stringify(body) : undefined
  };
  const res = await fetch(`${config.httpUrl}${url}`, fetchOptions);
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(`HTTP ${res.status}: ${errorText}`);
  }
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}
export async function fgetCompressdata(url: string): Promise<ArrayBuffer> {
  const res = await fetch(`${config.httpUrl}${url}`);
  if (!res.ok) {
    throw new Error(`HTTP error! status: ${res.status}`);
  }
  const data: any = await res.arrayBuffer();
  const decoded = await decode(data);
  return decoded;
}

export function newTab(url: string) {
  window.open(`${config.httpUrl}${url}`, '_blank', 'noopener=yes')
}
