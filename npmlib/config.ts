export const config = {
  httpUrl: `${window.location.protocol}//${window.location.hostname}:3880`,
  wsUrl: window.location.protocol === 'https:' ? `wss://${window.location.hostname}` : `ws://${window.location.hostname}:3880`,
};