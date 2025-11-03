
# Dockerfile pour servir un site statique (HTML/CSS/JS) avec nginx
FROM nginx:alpine

# Copier le contenu du dossier de travail dans le répertoire servi par nginx
COPY . /usr/share/nginx/html

# Exposer le port HTTP
EXPOSE 80

# Lancer nginx au premier plan
CMD ["nginx", "-g", "daemon off;"]

