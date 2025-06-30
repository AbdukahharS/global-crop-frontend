FROM node:22-alpine AS build

WORKDIR /srv/app

COPY package.json .

RUN npm install

COPY . .

RUN npm run build


FROM nginx:1.27-alpine-slim AS final

COPY --from=build /srv/app/dist /usr/share/nginx/html
COPY nginx.conf /temp/prod.conf

RUN envsubst /app < /temp/prod.conf > /etc/nginx/conf.d/default.conf
RUN rm /temp/prod.conf

CMD ["nginx", "-g", "daemon off;"]
