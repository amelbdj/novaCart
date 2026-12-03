FROM node:24.23.0-alpine AS dependencies

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm install

FROM node:24.23.0-alpine

WORKDIR /app

COPY --from=dependencies /app/node_modules ./node_modules
COPY package.json ./
COPY src/ ./src/

RUN adduser -D novacartuser
USER novacartuser

HEALTHCHECK --interval=10s --timeout=3s --start-period=15s \
    CMD ["node", "src/healthcheck.js"]

CMD ["npm", "start"]