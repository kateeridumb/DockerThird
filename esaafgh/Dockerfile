FROM node:alpine

WORKDIR /app

COPY package*.json ./

RUN npm install

COPY . .

RUN mkdir -p /data && chmod 755 /data

EXPOSE 3000

CMD ["npm", "start"]