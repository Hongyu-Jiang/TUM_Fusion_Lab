# 1. Base Image
FROM node:20-alpine AS base

# 2. Dependencies
FROM base AS deps
WORKDIR /app
COPY package.json package-lock.json* ./
RUN npm ci

# 3. Builder
FROM base AS builder
WORKDIR /app

# Accept build arguments for Next.js public environment variables
# These are baked into the build at build-time
ARG NEXT_PUBLIC_API_URL
ARG NEXT_PUBLIC_BASE_PATH=
ARG NEXT_PUBLIC_SPECKLE_PROJECT_ID
ARG NEXT_PUBLIC_SPECKLE_MODEL_IDS
ARG NEXT_PUBLIC_SPECKLE_TOKEN
ARG NEXT_PUBLIC_CESIUM_ION_TOKEN
ARG NEXT_PUBLIC_GEMINI_API_KEY
ENV NEXT_PUBLIC_API_URL=${NEXT_PUBLIC_API_URL}
ENV NEXT_PUBLIC_BASE_PATH=${NEXT_PUBLIC_BASE_PATH}
ENV NEXT_PUBLIC_SPECKLE_PROJECT_ID=${NEXT_PUBLIC_SPECKLE_PROJECT_ID}
ENV NEXT_PUBLIC_SPECKLE_MODEL_IDS=${NEXT_PUBLIC_SPECKLE_MODEL_IDS}
ENV NEXT_PUBLIC_SPECKLE_TOKEN=${NEXT_PUBLIC_SPECKLE_TOKEN}
ENV NEXT_PUBLIC_CESIUM_ION_TOKEN=${NEXT_PUBLIC_CESIUM_ION_TOKEN}
ENV NEXT_PUBLIC_GEMINI_API_KEY=${NEXT_PUBLIC_GEMINI_API_KEY}

# Copy dependencies and source code
COPY --from=deps /app/node_modules ./node_modules
COPY . .

# Log build configuration
RUN echo "Build config: API_URL=${NEXT_PUBLIC_API_URL:-<empty/relative>} BASE_PATH=${NEXT_PUBLIC_BASE_PATH:-<none>}"

# Build Next.js app with webpack (Turbopack has issues resolving #lodash subpath imports)
RUN npx next build --webpack

# 4. Runner (Production)
FROM base AS runner
WORKDIR /app

# Set production environment
ENV NODE_ENV=production
ENV PORT=3000
ENV HOSTNAME=0.0.0.0
ARG NEXT_PUBLIC_BASE_PATH=
ENV NEXT_PUBLIC_BASE_PATH=${NEXT_PUBLIC_BASE_PATH}

# Create non-root user for security
RUN addgroup --system --gid 1001 nodejs && \
  adduser --system --uid 1001 nextjs

# Copy built application
COPY --from=builder /app/public ./public
COPY --from=builder --chown=nextjs:nodejs /app/.next/standalone ./
COPY --from=builder --chown=nextjs:nodejs /app/.next/static ./.next/static

# Switch to non-root user
USER nextjs

# Expose port
EXPOSE 3000

# Health check (basePath-aware)
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "const bp=process.env.NEXT_PUBLIC_BASE_PATH||'';require('http').get('http://localhost:3000'+bp+'/api/health',(r)=>{process.exit(r.statusCode===200?0:1)})"

# Start the application
CMD ["node", "server.js"]