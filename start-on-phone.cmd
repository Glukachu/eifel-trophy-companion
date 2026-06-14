@echo off
title Eifel Trophy - Handy-Server
set "PATH=C:\Users\julia\node-portable\node-v22.12.0-win-x64;%PATH%"
cd /d "E:\CLAUDE\Code_workspace\eifel-trophy-companion"
echo.
echo ==============================================
echo   Eifel Trophy Companion - Server fuers Handy
echo ==============================================
echo.
echo [1/2] Baue App...
call node "node_modules\vite\bin\vite.js" build
echo.
echo [2/2] Server laeuft. Oeffne unten die "Network"-URL
echo       auf deinem Handy (gleiches WLAN, z.B. http://192.168.x.x:4173 ).
echo       Zum Beenden dieses Fenster schliessen oder STRG+C.
echo.
node "node_modules\vite\bin\vite.js" preview --host --port 4173
pause
