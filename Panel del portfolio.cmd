@echo off
title Panel del portfolio
cd /d "%~dp0"
node panel-portfolio\servidor.js --abrir
if errorlevel 1 pause
