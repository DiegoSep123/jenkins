FROM node:18-alpine
WORKDIR /app

# Instala dependencias
COPY package*.json ./
RUN npm ci --only=production

# Copia código
COPY . .

# Define puerto
ENV PORT=8888
EXPOSE 8888

# Arranque
CMD ["npm", "start"]
