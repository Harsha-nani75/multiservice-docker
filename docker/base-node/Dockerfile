# docker/base-node/Dockerfile
FROM node:20-alpine

LABEL maintainer="you@example.com"
ENV NODE_ENV=production

# Install runtime deps that are commonly needed
RUN apk add --no-cache bash tini

# Create a non-root user for security
RUN addgroup -S appgroup && adduser -S appuser -G appgroup

WORKDIR /app

# Use tini as entrypoint to handle signals correctly (best practice)
ENTRYPOINT ["/sbin/tini", "--"]
CMD ["node"]
