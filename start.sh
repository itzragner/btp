#!/bin/sh
echo "Checking Docker..."
if ! docker info >/dev/null 2>&1; then
  echo "Docker is not running yet. Starting Docker Desktop..."
  if command -v open >/dev/null 2>&1; then
    open -a Docker
  else
    echo "Could not start Docker Desktop automatically. Please open it manually, wait until it's ready, then run this script again."
    exit 1
  fi

  echo "Waiting for Docker to be ready, this can take a minute..."
  count=0
  until docker info >/dev/null 2>&1; do
    sleep 3
    count=$((count + 1))
    if [ "$count" -ge 40 ]; then
      echo "Docker did not start in time. Please open Docker Desktop manually and wait until it's ready, then run this script again."
      exit 1
    fi
  done
fi

echo "Docker is ready."
echo "Starting the application, this can take a few minutes the first time..."
docker compose up --build -d
echo ""
echo "Done. Opening the site in your browser..."
sleep 5
if command -v open >/dev/null 2>&1; then
  open http://localhost:3000
elif command -v xdg-open >/dev/null 2>&1; then
  xdg-open http://localhost:3000
fi
echo ""
echo "If the page does not load yet, wait a moment and refresh it."
