# Stage 1: build the static files
FROM node:lts-alpine AS builder
WORKDIR /app

# The build fetches the portfolio workspace with Git (scripts/fetch-workspace.mjs).
RUN apk add --no-cache git

COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund

COPY . .
RUN npm run build

# Stage 2: serve them. No Node at run time: the site is static files only
# (R-060; ADR-0001 of the site's design).
FROM nginx:alpine AS runner

COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/out /usr/share/nginx/html

EXPOSE 3000
