npx create-react-app .
npm install --save-dev typescript @types/react @types/react-dom


npx tsc --init

{
  "compilerOptions": {
    "target": "ES2020",
    "module": "ESNext",
    "jsx": "react-jsx",
    "moduleResolution": "Node",
    "strict": false,
    "allowJs": true,
    "checkJs": false,
    "isolatedModules": true,
    "esModuleInterop": true,
    "skipLibCheck": true
  },
  "include": ["src"]
}
npm install --save-dev cross-env
npm install vite @vitejs/plugin-react --save-dev
