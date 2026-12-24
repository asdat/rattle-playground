# Offline test image for rattle-playground.
# Build: docker build -f .oss-scanner/Dockerfile -t oss-rattle-playground .
# Test:  docker run --rm --network none oss-rattle-playground node test.mjs
FROM node:22-slim@sha256:c88745c2d38bc82ba20d2bdfdb18423b1d2b8968dbcfc6dbae140044ed14b31e
WORKDIR /src
COPY . .
# No dependencies to install: the interpreter and tests use only Node built-ins.
RUN node test.mjs
CMD ["node", "test.mjs"]
