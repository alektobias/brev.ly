# Build: docker build -f apps/server/Dockerfile -t brevly-server .
# Context: You MUST run the build command from the root of the monorepo

# Base image
FROM oven/bun:1.3-alpine AS base

# Builder stage: Prune the monorepo for just the server app
FROM base AS pruner
WORKDIR /app
COPY . .
# This will extract the necessary files for the "server" app into an "out" directory
RUN bunx turbo prune server --docker

# Installer stage: Install dependencies and build the app
FROM base AS installer
WORKDIR /app

# First install dependencies (this step is cached unless package.json/bun.lock changes)
# Copy the pruned lockfile and package.jsons
COPY --from=pruner /app/out/json/ .
COPY --from=pruner /app/out/bun.lock ./bun.lock
# We use --no-save so it doesn't complain about lockfile drift inside docker
RUN bun install --no-save

# Copy the rest of the source code for the server app
COPY --from=pruner /app/out/full/ .
# Build the project
RUN bunx turbo run build --filter=server...

# Runner stage: Create the final lean production image
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Do not run as root
USER bun

# Copy built application and node_modules from the installer stage
COPY --from=installer --chown=bun:bun /app/apps/server/dist ./apps/server/dist
COPY --from=installer --chown=bun:bun /app/apps/server/package.json ./apps/server/package.json
COPY --from=installer --chown=bun:bun /app/apps/server/drizzle ./apps/server/drizzle
COPY --from=installer --chown=bun:bun /app/apps/server/drizzle.config.ts ./apps/server/drizzle.config.ts
COPY --from=installer --chown=bun:bun /app/apps/server/src/db ./apps/server/src/db

# We need node_modules for runtime dependencies
COPY --from=installer --chown=bun:bun /app/node_modules ./node_modules
COPY --from=installer --chown=bun:bun /app/apps/server/node_modules ./apps/server/node_modules

EXPOSE 3000

# Start the server (executing from root workspace context)
WORKDIR /app/apps/server
CMD ["bun", "run", "start"]
