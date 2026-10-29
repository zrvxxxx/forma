FROM node:22-alpine AS base
RUN corepack enable pnpm
WORKDIR /app
COPY package*.json pnpm*.yaml ./

FROM base AS development
RUN pnpm install --frozen-lockfile 
COPY . .
CMD [ "pnpm", "dev" ]
