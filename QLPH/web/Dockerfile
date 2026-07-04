# Stage 1: Build the React/Vite application
FROM node:20-alpine AS build

WORKDIR /app

# Copy package files first for better layer caching
COPY package.json package-lock.json ./

# Install dependencies
RUN npm ci --legacy-peer-deps && npm install @rollup/rollup-linux-x64-musl --save-optional --legacy-peer-deps --no-audit --no-fund

# Copy all source files
COPY . .

# Build the application
# VITE_APP_BASE_URL and VITE_REMOTE_SERVICE_BASE_URL are injected at build time
ARG VITE_APP_BASE_URL=http://localhost:44311/
ARG VITE_REMOTE_SERVICE_BASE_URL=http://localhost:44311
ARG VITE_PORT=3000

ENV VITE_APP_BASE_URL=$VITE_APP_BASE_URL
ENV VITE_REMOTE_SERVICE_BASE_URL=$VITE_REMOTE_SERVICE_BASE_URL
ENV VITE_PORT=$VITE_PORT

RUN npm run build

# Stage 2: Serve with nginx
FROM nginx:alpine

# Remove default nginx config
RUN rm /etc/nginx/conf.d/default.conf

# Copy custom nginx config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copy built app from build stage
COPY --from=build /app/dist /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
