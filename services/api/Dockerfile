FROM node:22-alpine AS base
EXPOSE 3000
RUN corepack enable pnpm
WORKDIR /app
COPY package.json pnpm*.yaml ./
RUN corepack install
RUN pnpm i --frozen-lockfile

FROM base AS developments
CMD [ "pnpm", "start:dev" ]

FROM base AS builder
RUN CI=true pnpm i --frozen-lockfile
COPY . .
RUN pnpm run build

FROM node:22-alpine AS production
RUN corepack enable pnpm
WORKDIR /app
ENV NODE_ENV=production
COPY package.json pnpm*.yaml ./
RUN CI=true pnpm i --prod --frozen-lockfile && pnpm store prune
COPY --from=builder /app/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "dist/main.js"]
