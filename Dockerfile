# Stage 1: Build
FROM node:20-alpine AS builder
WORKDIR /app

# Enable corepack to use Yarn 4
RUN corepack enable

# Copy package files and Yarn 4 config
COPY package.json yarn.lock .yarnrc.yml ./
# If you have a .yarn folder (common in Yarn 4), uncomment the line below:
# COPY .yarn ./.yarn

# Install dependencies using Yarn 4 syntax
RUN yarn install --immutable

# Copy the rest of the files and build
COPY . .
RUN yarn build

# Stage 2: Runner
FROM node:20-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

RUN addgroup --system --gid 1001 nodejs && \
    adduser --system --uid 1001 nextjs

COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

USER nextjs
EXPOSE 3000
CMD ["node", "server.js"]