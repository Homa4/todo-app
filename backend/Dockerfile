FROM node:22-slim AS deps
RUN apt-get update \
    && apt-get install -y --no-install-recommends python3 make g++ \
    && rm -rf /var/lib/apt/lists/*
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --omit=dev

FROM node:22-slim AS runner
ENV NODE_ENV=production
ENV DB_PATH=/data/todo.db
ENV PORT=4000
WORKDIR /app

COPY package.json ./
COPY src ./src
COPY --from=deps /app/node_modules ./node_modules

RUN mkdir -p /data
# VOLUME ["/data"]

EXPOSE 4000
CMD ["node", "src/server.js"]
