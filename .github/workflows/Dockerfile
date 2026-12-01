
# Use Node.js Alpine image
FROM node:24-alpine

# Set working directory
WORKDIR /app

# Copy package files
COPY package*.json ./

# Install production dependencies
RUN npm install --omit=dev

# Copy application source code
COPY . .

# Application port
EXPOSE 3000

# Start Node.js application
CMD ["npm", "start"]
