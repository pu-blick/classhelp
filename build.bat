@echo off
chcp 65001 >nul
cd /d "D:\커서프로젝트\classhelp\스마트-클래스-자리-배치기"
rmdir /s /q dist 2>nul
node node_modules\vite\bin\vite.js build
