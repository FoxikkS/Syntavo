@echo off
setlocal

echo Building frontend (web)...
pushd web
call npm install
if errorlevel 1 (
    echo npm install failed.
    exit /b 1
)
call npm run build
if errorlevel 1 (
    echo Frontend build failed.
    popd
    exit /b 1
)
popd

if not exist dist mkdir dist

echo Building Syntavo.exe...
go build -ldflags="-H=windowsgui" -o dist\Syntavo.exe .\backend\cmd
if errorlevel 1 (
    echo Build failed.
    exit /b 1
)

echo Built dist\Syntavo.exe
