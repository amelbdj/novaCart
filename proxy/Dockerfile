FROM nginx:1.28.3-alpine

COPY nginx.conf /etc/nginx/conf.d/default.conf

HEALTHCHECK --interval=10s --timeout=3s --start-period=10s \
    CMD ["wget", "-qO-", "http://127.0.0.1/health"]