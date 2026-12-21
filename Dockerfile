FROM node:22.18-slim
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci --no-audit --no-fund
COPY src/ src/
COPY test/ test/
COPY docs/ docs/
CMD ["npm", "test"]
