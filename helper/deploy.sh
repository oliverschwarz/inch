#!/bin/bash

# Deploy dist/ folder to remote server via scp
# Requires .env file with DEPLOY_HOST, DEPLOY_USER, DEPLOY_PATH

set -e

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_DIR="$(dirname "$SCRIPT_DIR")"
ENV_FILE="$SCRIPT_DIR/.env"

# Check for .env file
if [ ! -f "$ENV_FILE" ]; then
    echo "Error: .env file not found at $ENV_FILE"
    echo "Copy .env.example to .env and fill in your credentials."
    exit 1
fi

# Source environment variables
source "$ENV_FILE"

# Validate required variables
if [ -z "$DEPLOY_HOST" ] || [ -z "$DEPLOY_USER" ] || [ -z "$DEPLOY_PATH" ]; then
    echo "Error: Missing required environment variables."
    echo "Ensure DEPLOY_HOST, DEPLOY_USER, and DEPLOY_PATH are set in .env"
    exit 1
fi

# Check if dist folder exists
if [ ! -d "$PROJECT_DIR/dist" ]; then
    echo "Error: dist/ folder not found. Run 'npm run build' first."
    exit 1
fi

echo "Deploying to $DEPLOY_USER@$DEPLOY_HOST:$DEPLOY_PATH"

# Deploy using scp
scp -r "$PROJECT_DIR/dist/"* "$DEPLOY_USER@$DEPLOY_HOST:$DEPLOY_PATH"

echo "Deployment complete."
