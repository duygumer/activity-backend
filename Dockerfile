FROM node:18-alpine

WORKDIR /app

# Package dosyalarını kopyala
COPY package*.json ./
COPY tsconfig.json ./
COPY prisma ./prisma/

# Prisma generate aşamasında ihtiyaç duyulan varsayılan bağlantı
ENV DATABASE_URL=postgresql://activityuser:sena2002nur@postgres:5432/activitydb

# Bağımlılıkları yükle
RUN npm ci

# Prisma client'ı oluştur
RUN npx prisma generate

# Kaynak kodları kopyala
COPY . .

# TypeScript'i derle
RUN npm run build

EXPOSE 3000

CMD ["npm", "start"]