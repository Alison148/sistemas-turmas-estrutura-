FROM node:20

WORKDIR /usr/src/app

COPY package*.json ./
RUN npm install -g @angular/cli@17 && npm install

COPY . .

EXPOSE 4200
CMD ["npm", "start"]
