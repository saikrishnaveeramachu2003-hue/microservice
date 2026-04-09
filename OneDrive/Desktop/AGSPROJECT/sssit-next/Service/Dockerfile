FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

EXPOSE 9000

CMD ["npx", "json-server", "--watch", "db.json", "--host", "0.0.0.0", "-p", "9000"]