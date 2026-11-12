@echo off
chcp 936 >nul
cd /d "%~dp0"
set "PATH=C:\Users\hp\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\node\bin;%PATH%"
if not exist node_modules (
  echo 第一次运行，正在装依赖...
  node "C:\Users\hp\.dsh\dsh-runtimes\dsh-primary-runtime\dependencies\pnpm\bin\pnpm.mjs" install --registry=https://registry.npmmirror.com
)
start "" http://127.0.0.1:5180/
node node_modules\vite\bin\vite.js --port 5180
pause
