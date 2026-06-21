FROM node:22-alpine

WORKDIR /app

COPY package*.json ./
RUN npm install --omit=dev

COPY . .

ENV PORT=4500
EXPOSE 4500

CMD ["npm", "start"]

