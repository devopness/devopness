IMAGE=devopness-web-app
TAG ?= latest

.PHONY: all build

all: build

build: ## Build image to be used during development on local environment
	@docker buildx build --platform linux/amd64 -f Dockerfile-dev -t $(IMAGE):$(TAG) .

# TO DO: build production mode, to be server as HTML and node as a Node.js application
# build-prod: IMAGE=devopness-web-prod
# build-prod: ## Build image the way it will be used in production
# 	@docker build -f Dockerfile-prod -t $(IMAGE) .
#     "docker:build-as-html": "docker build -f Dockerfile-prod . -t devopness-web",

# Sets `ARGS=install` to achieve the same as `make bun ARGS=install`
dev: TAG=dev
dev: ARGS=install
dev: bun
dev: build ## Start development environment
	$(info Starting development environment...)
	@DEVOPNESS_WEB_IMAGE_NAME=${IMAGE} DEVOPNESS_WEB_IMAGE_TAG=${TAG} \
	docker compose up -d

	$(info Dev environment is ready! Yaaay! Web app is initializing. This may take a few minutes...)
	docker compose logs web

# TO DO: run production mode from a container
# prod: build-prod ## Start application in production mode, serving HTML content through a web server
# 	@docker run --rm \
# 	-v $(PWD):/app \
#   -p 3000:3000
# 	-...

shell: TAG=dev
shell: ## Run a container using dev-tools image for ad-hoc tasks and debugging
	@docker run --rm \
	-v $(PWD):/app \
	-it \
	-p 3100:3000 \
	-p 4100:4000 \
	-p 6106:6006 \
	-p 9100:9000 \
	--name shell_dev \
	$(IMAGE):$(TAG) \
	/bin/bash

test: TAG=dev
test: build ## Run tests using dev image. Useful to reproduce CI/CD failed pipelines
	@docker run --rm \
	-v $(PWD):/app \
	-it \
	--name web_test \
	$(IMAGE):$(TAG) \
	bun run test

bun: TAG=dev
bun: ## Run bun with the provided ARGS. e.g.: `make bun ARGS=test`
	$(info npm - Running bun $(ARGS)...)
	@docker run --rm \
	-v $(PWD):/app \
	--name api-docs-npm \
	-it \
	--name web_bun \
	$(IMAGE):$(TAG) \
	bun $(ARGS)

install: TAG=dev
install: ## Install project dependencies
	$(info bun - Installing dependencies ...)
	@docker run --rm \
	-v $(PWD):/app \
	-it \
	--name web_bun_install \
    $(IMAGE):$(TAG) bun install

lint: TAG=dev
lint: ## Run linters
	$(info Running linters ...)
	@docker run --rm \
	-v $(PWD):/app \
	-it \
	--name devopness_web_app_lint \
    $(IMAGE):$(TAG) \
    bun run check:prettier src/**/\*.ts src/**/\*.tsx && \
    bun run check:eslint src/**/\*.ts src/**/\*.tsx && \
    bunx tsc --noEmit

format: TAG=dev
format: ## Run formatters
	$(info Running formatters ...)
	@docker run --rm \
	-v $(PWD):/app \
	-it \
	--name devopness_web_app_format \
    $(IMAGE):$(TAG) \
    bun run check:prettier src/**/\*.ts src/**/\*.tsx --write && \
    bun run check:eslint src/**/\*.ts src/**/\*.tsx --fix

help: ## Show this help.
# `help' function obtained from GitHub gist: https://gist.github.com/prwhite/8168133?permalink_comment_id=4160123#gistcomment-4160123
	@echo Devopness Web App - Dev environment
	@echo
	@awk 'BEGIN {FS = ": .*##"; printf "\nUsage:\n  make \033[36m\033[0m\n"} /^[$$()% 0-9a-zA-Z_-]+(\\:[$$()% 0-9a-zA-Z_-]+)*:.*?##/ { gsub(/\\:/,":", $$1); printf "  \033[36m%-16s\033[0m %s\n", $$1, $$2 } /^##@/ { printf "\n\033[1m%s\033[0m\n", substr($$0, 5) } ' $(MAKEFILE_LIST)

.DEFAULT_GOAL=help
