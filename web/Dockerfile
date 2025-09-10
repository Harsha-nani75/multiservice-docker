# web/Dockerfile
FROM example/base-node:20-alpine AS build
WORKDIR /app
COPY package.json build-script.js src/ ./
RUN npm ci --production || true
RUN node build-script.js

# Stage 2: nginx static server
FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
# Healthcheck for web
HEALTHCHECK --interval=10s --timeout=3s --retries=3 \
  CMD wget -qO- http://localhost:80/ || exit 1
