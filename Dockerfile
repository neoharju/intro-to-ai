# Course site image: the front-end assets are built from src/ with Node, and the static site is
# served by an unprivileged nginx. Base images are pinned by digest and written out in the FROM
# lines, where Dependabot finds them (.github/dependabot.yml) and proposes tag and digest together.
FROM node:24.24.0-alpine3.24@sha256:0a86784c21bbebb1d901d01fcfb06659da580c0d7e81a712d93e4fa2fb3a89f0 AS build
WORKDIR /build

# Dependencies first, so editing pages or sources does not reinstall them. `npm ci` installs
# exactly what package-lock.json pins (with integrity hashes); .npmrc disables install scripts.
# Behind a TLS-intercepting proxy, pass its CA: docker build --secret id=ca_bundle,src=ca.pem .
COPY package.json package-lock.json .npmrc ./
RUN --mount=type=cache,target=/root/.npm \
    --mount=type=secret,id=ca_bundle,required=false \
    if [ -s /run/secrets/ca_bundle ]; then export NODE_EXTRA_CA_CERTS=/run/secrets/ca_bundle; fi; \
    npm ci --no-audit --no-fund

# The build context is limited by .dockerignore to the published site and the asset sources. Of the files at its root the
# site needs the service worker (sw.js), the router's list of pages (pages.json), the index of the search (search.json) and
# the simplified English of the front page (simple.json); the notices go with the third-party code. The Check workflow loads
# every page from this image: a file that is missing here is missed there.
COPY . .
RUN npm run build \
    && mkdir /site \
    && cp -R index.html simple.json pages.json search.json sw.js LICENSE THIRD_PARTY_NOTICES.txt \
        week* quiz glossary img files fonts javascripts stylesheets /site/

# The -slim variant: nginx without the optional modules and curl, which a static site does not need. (Since nginx 1.30.7
# the images are published under nginx/ only; those under nginxinc/, the address before, get no more updates.)
FROM nginx/nginx-unprivileged:1.30.9-alpine3.24-slim@sha256:68069c02fe0c6c463c156022a2f082488504adef547c2423e94e01e1d92646fd AS site
COPY docker/nginx.conf /etc/nginx/nginx.conf
# Content stays owned by root: the nginx user (101) can read it but not modify it.
COPY --from=build /site/ /usr/share/nginx/html/
USER 101:101
EXPOSE 8080
# (The first check comes after a second, so that docker compose up --wait is done as soon as the site is there.)
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --start-interval=1s --retries=3 \
    CMD ["wget", "-q", "-O", "/dev/null", "http://127.0.0.1:8080/healthz"]
# nginx runs directly as PID 1; the upstream entrypoint scripts only rewrite configuration,
# which this image neither needs nor allows (read-only root filesystem).
ENTRYPOINT ["nginx", "-g", "daemon off;"]
