FROM node:22-alpine AS base
EXPOSE 3000
RUN corepack enable pnpm
WORKDIR /app
COPY package.json pnpm*.yaml ./
RUN corepack install
RUN pnpm i --frozen-lockfile

FROM base AS developments
CMD [ "pnpm", "start:dev" ]
