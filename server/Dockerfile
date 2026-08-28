FROM node:22-alpine
WORKDIR /app
COPY package.json ./
COPY index.js feed.js ./
ENV PORT=3001
EXPOSE 3001
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s \
  CMD wget -qO- http://127.0.0.1:3001/health >/dev/null || exit 1
CMD ["node", "index.js"]
