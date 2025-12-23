# Étape 1 : Build Angular
FROM node:20.19.0 AS build
WORKDIR /app

# Copier les fichiers package et installer les dépendances
COPY package*.json ./
RUN npm install

# Copier tout le code source
COPY . .

# Build Angular en mode production
RUN npm run build -- --configuration production

# Vérification du contenu (optionnel)
RUN ls -la /app/dist

# Étape 2 : Préparer l'image Nginx
FROM nginx:stable-alpine

# Supprimer le contenu par défaut
RUN rm -rf /usr/share/nginx/html/*

# Copier le build Angular dans Nginx
COPY --from=build /app/dist/frontend/browser /usr/share/nginx/html

# Copier la config Nginx
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Exposer le port 80
EXPOSE 80

# Démarrer Nginx
CMD ["nginx", "-g", "daemon off;"]
