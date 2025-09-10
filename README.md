
---

```markdown
# Docker Multi-Service Project

This project is a **hands-on exercise** to help you master advanced Docker skills by setting up a realistic multi-service environment. It closely follows the structure and requirements outlined at [roadmap.sh](https://roadmap.sh/projects/multiservice-docker).

##  Project Overview

You'll build and orchestrate multiple interconnected services using Docker Compose, implementing best practices such as:

- Multi-stage builds and custom base images  
- Networks and service communication  
- Persistent data storage with volumes  
- Handling sensitive data with Docker secrets  
- Health checks and logging with log rotation  
- A reverse proxy for unified access  

---

##  Components

- **Web Application**  
  A React-like frontend (static HTML/JS) served via Nginx.

- **API Service**  
  A Node.js + Express backend connected to MongoDB and Redis.

- **Database**  
  MongoDB for persistent data storage.

- **Cache**  
  Redis for performance optimization.

- **Reverse Proxy**  
  Nginx routes incoming requests to web and API services.

- **Service Discovery (Optional)**  
  Consul UI included for exploring service registration and discovery.

---

##  Features & Best Practices

- **Docker Compose** for multi-container orchestration  
- **Custom base image** (`example/base-node:20-alpine`) for shared runtime environment  
- **Multi-stage builds** to reduce image size and improve performance  
- **docker networks** for isolated, secure service communication  
- **Volumes** for persisting MongoDB and Redis data  
- **Docker secrets** to protect credentials like DB passwords and JWT secrets  
- **Health checks** to monitor container readiness  
- **Log rotation** using `json-file` driver options to avoid excessive disk usage  

---

##  Setup & Usage

1. **Clone or create your project directory**, matching the structure described in this directory.

2. **Add required secrets**:

   Create files under `secrets/` directory:
   - `mongodb_root_password.txt`: your MongoDB root password
   - `jwt_secret.txt`: your JWT signing secret

3. **Optional**: Build the custom base image (so Compose can use it):
   ```bash
   docker build -t example/base-node:20-alpine docker/base-node
   ```

4. **Launch the full stack**:
   ```bash
   docker compose up --build
   ```

   After startup:
   - Visit `http://localhost/` to see the frontend (served via Nginx)
   - Hit `http://localhost/api/info` for the API endpoint
   - Check Consul's UI at `http://localhost:8500` (optional service discovery view)

5. **Clean up**:
   ```bash
   docker compose down -v
   ```

---

##  Links & References

- Full project inspiration and roadmap: [roadmap.sh multiservice-docker](https://roadmap.sh/projects/multiservice-docker)  
- Concepts covered:
  - [Docker multi-stage builds](https://docs.docker.com/develop/develop-images/multistage-build/)
  - [Docker secrets in Compose](https://docs.docker.com/compose/compose-file/compose-file-v3/#secrets)
  - [Healthchecks in Docker Compose](https://docs.docker.com/compose/compose-file/compose-file-v3/#healthcheck)
  - [Docker logging drivers](https://docs.docker.com/config/containers/logging/configure/)

---

##  Stretch Goals (Optional Enhancements)

- Enable live-reload during development using `docker-compose.override.yml`
- Implement Consul self-registration within services
- Add CI/CD pipeline (e.g., GitHub Actions) for automated builds/deployments
- Convert to Kubernetes manifests or Helm charts for scalable deployment
- Introduce additional services like message queues, authentication layers, etc.

---

###  Summary

This project gives you real-world Docker experience—designing, building, and composing services with production-style considerations.  
It's an excellent fit for learning container best practices and preparing for complex deployments in the wild.
