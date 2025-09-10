# api/Dockerfile
# Stage 1: build (we'll still use node base mainly for installing deps)
FROM example/base-node:20-alpine AS build

WORKDIR /app
COPY package.json package-lock.json* ./
# Install only dependencies (not dev) to keep slimmer
RUN npm ci --only=production

COPY . .

# Stage 2: runtime image - minimal
FROM alpine:3.19
RUN apk add --no-cache ca-certificates nodejs npm tini
# Create app user
RUN addgroup -S appgroup && adduser -S appuser -G appgroup
WORKDIR /app

# Copy node_modules and source from build stage
COPY --from=build /app/node_modules ./node_modules
COPY --from=build /app/src ./src
COPY --from=build /app/package.json ./package.json

USER appuser
ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node", "src/index.js"]
