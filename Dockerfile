FROM node:22.18-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY . .
RUN chown node:node /app
USER node
CMD ["npm", "test"]
