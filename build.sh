#!/bin/bash

# Color codes for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}╔════════════════════════════════════════════╗${NC}"
echo -e "${GREEN}║  Dental Hospital PMS - Production Builder  ║${NC}"
echo -e "${GREEN}╚════════════════════════════════════════════╝${NC}\n"

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo -e "${YELLOW}Installing dependencies...${NC}"
    npm install
    if [ $? -ne 0 ]; then
        echo -e "${RED}❌ Failed to install dependencies${NC}"
        exit 1
    fi
fi

# Show menu
echo "Select build target:"
echo "  1) Windows only"
echo "  2) macOS only"
echo "  3) Both (Windows + macOS)"
echo "  4) Exit"
echo ""
read -p "Enter choice [1-4]: " choice

case $choice in
    1)
        echo -e "\n${YELLOW}Building for Windows...${NC}\n"
        npm run build:win
        if [ $? -eq 0 ]; then
            echo -e "\n${GREEN}✓ Windows build complete!${NC}"
            echo -e "Output: ${YELLOW}dist/${NC}\n"
        else
            echo -e "\n${RED}❌ Windows build failed${NC}\n"
            exit 1
        fi
        ;;
    2)
        echo -e "\n${YELLOW}Building for macOS...${NC}\n"
        npm run build:mac
        if [ $? -eq 0 ]; then
            echo -e "\n${GREEN}✓ macOS build complete!${NC}"
            echo -e "Output: ${YELLOW}dist/${NC}\n"
        else
            echo -e "\n${RED}❌ macOS build failed${NC}\n"
            exit 1
        fi
        ;;
    3)
        echo -e "\n${YELLOW}Building for Windows and macOS...${NC}\n"
        npm run build:all
        if [ $? -eq 0 ]; then
            echo -e "\n${GREEN}✓ All builds complete!${NC}"
            echo -e "Output: ${YELLOW}dist/${NC}\n"
        else
            echo -e "\n${RED}❌ Build failed${NC}\n"
            exit 1
        fi
        ;;
    4)
        echo "Bye!"
        exit 0
        ;;
    *)
        echo -e "${RED}Invalid choice${NC}"
        exit 1
        ;;
esac

# Show created files
echo -e "${GREEN}Files in dist/:${NC}"
ls -lh dist/ 2>/dev/null | tail -n +2 | awk '{printf "  %-40s %10s\n", $9, $5}'

echo -e "\n${GREEN}To create release packages, run:${NC}"
echo "  npm run release:win    # Create Windows release zip"
echo "  npm run release:mac    # Create macOS release zip"
echo "  npm run release:all    # Create all release zips"
echo ""
