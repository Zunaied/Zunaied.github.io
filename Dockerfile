# ---- build the static site ----
FROM node:22-alpine AS build
WORKDIR /app
# Canonical/OG URLs point at the real published site, so a throwaway tunnel URL
# never competes with it for the same content.
ARG SITE_URL=https://zunaied.github.io
ENV SITE_URL=$SITE_URL
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build

# ---- serve it ----
FROM nginx:1.27-alpine AS runtime
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s \
  CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1
CMD ["nginx", "-g", "daemon off;"]
