@echo off
setlocal
set MSG=%*
if "%MSG%"=="" set MSG=Actualizacion de Ortografia Socratica 3
git add .
git commit -m "%MSG%"
git push origin main
pause
