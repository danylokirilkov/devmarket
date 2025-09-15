FROM node:20

WORKDIR /app

# Копируем package.json и package-lock.json
COPY ../../frontend/package*.json ./

RUN npm install

# Копируем весь фронтенд проект
COPY ../../frontend/ ./

EXPOSE 5173

CMD ["npm", "run", "dev"]
