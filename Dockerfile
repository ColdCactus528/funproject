# ---- build ----
FROM node:20-alpine AS build
WORKDIR /app

# зависимости
COPY package*.json ./
RUN npm ci

# исходники
COPY . .
RUN npm run build

# ---- run ----
FROM nginx:alpine
# Vite build кладёт в dist/
COPY --from=build /app/dist /usr/share/nginx/html

# SPA routing (react-router)
RUN printf 'server {\n\
  listen 80;\n\
  server_name _;\n\
  root /usr/share/nginx/html;\n\
  index index.html;\n\
  location / {\n\
    try_files $uri $uri/ /index.html;\n\
  }\n\
}\n' > /etc/nginx/conf.d/default.conf

EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
