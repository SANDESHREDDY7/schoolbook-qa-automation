FROM node:18-alpine

# Install dependencies for Chromium
RUN apk add --no-cache \
    chromium \
    noto-sans \
    ttf-liberation

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install Node dependencies
RUN npm ci --only=production

# Copy application files
COPY qa-automation.js ./
COPY src/ ./src/
COPY config/ ./config/

# Create necessary directories
RUN mkdir -p reports logs screenshots

# Set Puppeteer to use system Chromium
ENV PUPPETEER_EXECUTABLE_PATH=/usr/bin/chromium-browser
ENV PUPPETEER_SKIP_CHROMIUM_DOWNLOAD=true

# Set Node memory limit
ENV NODE_OPTIONS="--max-old-space-size=2048"

# Run the automation
CMD ["node", "qa-automation.js"]
