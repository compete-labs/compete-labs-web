# Use Node.js 20+ Alpine image for building and running the monorepo web application
FROM node:20-alpine AS base

# Install bun globally as specified by packageManager in root package.json
RUN npm install -g bun@1.4.2

# -----------------------------------------------------------------------------
# 1. Dependencies Stage
# -----------------------------------------------------------------------------
FROM base AS deps
WORKDIR /app

# Copy root monorepo files and workspaces configuration
COPY package.json bun.lock ./
COPY apps/web/package.json ./apps/web/package.json
COPY packages/ui/package.json ./packages/ui/package.json
COPY packages/eslint-config/package.json ./packages/eslint-config/package.json
COPY packages/typescript-config/package.json ./packages/typescript-config/package.json


# Install dependencies using bun
RUN bun install --frozen-lockfile || bun install

# -----------------------------------------------------------------------------
# 2. Build Stage
# -----------------------------------------------------------------------------
FROM base AS builder
WORKDIR /app

# Accept build arguments matching docker-compose.yml build args
ARG NEXT_PUBLIC_COBALT_API_URL
ARG NEXT_PUBLIC_COMPETITION_CONTRACT
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_AI_API_URL
ARG NEXT_PUBLIC_IPFS_BASE_URL
ARG NEXT_PUBLIC_TREASURY_PRIZE_CONTRACT
ARG NEXT_PUBLIC_TREASURY_PLATFORM_CONTRACT
ARG NEXT_PUBLIC_PRICE_COMPETITION_MANAGER_CONTRACT
ARG NEXT_PUBLIC_LISTING_TOKEN_PRIZE_CONTRACT
ARG NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID

ENV NEXT_PUBLIC_COBALT_API_URL=${NEXT_PUBLIC_COBALT_API_URL}
ENV NEXT_PUBLIC_COMPETITION_CONTRACT=${NEXT_PUBLIC_COMPETITION_CONTRACT}
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
ENV NEXT_PUBLIC_AI_API_URL=${NEXT_PUBLIC_AI_API_URL}
ENV NEXT_PUBLIC_IPFS_BASE_URL=${NEXT_PUBLIC_IPFS_BASE_URL}
ENV NEXT_PUBLIC_TREASURY_PRIZE_CONTRACT=${NEXT_PUBLIC_TREASURY_PRIZE_CONTRACT}
ENV NEXT_PUBLIC_TREASURY_PLATFORM_CONTRACT=${NEXT_PUBLIC_TREASURY_PLATFORM_CONTRACT}
ENV NEXT_PUBLIC_PRICE_COMPETITION_MANAGER_CONTRACT=${NEXT_PUBLIC_PRICE_COMPETITION_MANAGER_CONTRACT}
ENV NEXT_PUBLIC_LISTING_TOKEN_PRIZE_CONTRACT=${NEXT_PUBLIC_LISTING_TOKEN_PRIZE_CONTRACT}
ENV NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID=${NEXT_PUBLIC_WALLETCONNECT_PROJECT_ID}
ENV NODE_ENV=production

# Copy dependencies and source code
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Build the Next.js app inside apps/web
WORKDIR /app/apps/web
RUN bun run build

# -----------------------------------------------------------------------------
# 3. Production / Development Runner Stage
# -----------------------------------------------------------------------------
FROM base AS runner
WORKDIR /app

ENV NODE_ENV=production
ENV PORT=3000

# Copy built artifacts and necessary files from builder
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/packages ./packages
COPY --from=builder /app/apps/web/node_modules ./apps/web/node_modules
COPY --from=builder /app/package.json ./package.json
COPY --from=builder /app/apps/web/package.json ./apps/web/package.json
COPY --from=builder /app/apps/web/next.config.ts ./apps/web/next.config.ts
COPY --from=builder /app/apps/web/.next ./apps/web/.next
COPY --from=builder /app/apps/web/public ./apps/web/public

EXPOSE 3000

WORKDIR /app/apps/web
CMD ["bun", "run", "start"]
