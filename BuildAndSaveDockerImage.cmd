REM Prerequisites:
REM Upgrade project version on package.json
REM Upgrade docker version below
REM Docker running
REM DB running

@echo off
setlocal

REM Define variables
set "NAME=peter-araujo-portfolio"
set "VERSION=1.0.11"

REM Print them in required format
echo NAME = "%NAME%"
echo VERSION = "%VERSION%"

REM Ensure docker-output directory exists to prevent save errors
if not exist "docker-output" mkdir docker-output

REM Build Docker image using docker-compose
REM This will automatically read the .env file and the NAME/VERSION vars set above
echo Building image with Docker Compose...
docker compose build

REM Save Docker image
echo Saving image to docker-output/%NAME%-%VERSION%.tar...
docker save -o docker-output/%NAME%-%VERSION%.tar %NAME%:%VERSION%

echo Build and save complete!
endlocal
