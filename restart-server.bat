@echo off
echo Stopping any existing server on port 4000...
FOR /F "tokens=5" %%P IN ('netstat -ano ^| findstr :4000') DO (
  echo Killing process PID: %%P
  taskkill /PID %%P /F
)

echo.
echo Starting server...
npm run server