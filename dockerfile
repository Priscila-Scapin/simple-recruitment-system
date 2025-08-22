# Use Node LTS
FROM node:20-alpine

# Define diretório de trabalho
WORKDIR /app

# Copia package.json e yarn.lock / package-lock.json
COPY package*.json ./

# Instala dependências
RUN npm install

# Copia todo o projeto
COPY . .

# Gera Prisma Client
RUN npx prisma generate

# Exponha a porta do Next.js
EXPOSE 3000

# Comando para rodar em dev
CMD ["npm", "run", "dev"]
