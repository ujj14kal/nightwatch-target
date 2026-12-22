FROM node:22.18-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY src/ /app/src/
COPY docs/ /app/docs/
COPY test/ /app/test/
CMD ["npm", "test"]
