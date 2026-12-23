@echo off
chcp 936 >nul
cd /d "%~dp0"
set "PATH=C:\Program Files\Git\cmd;%PATH%"
git add -A
set /p msg=这次改了什么（回车跳过用默认提示）:
if "%msg%"=="" set msg=update
git commit -m "%msg%"
git push
pause