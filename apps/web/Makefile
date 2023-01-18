IMAGE=devopness-web-dev
TAG ?= latest

.PHONY: all build

all: build

build-dev: ## Build image to be used during development on local environment
	@docker build -f Dockerfile-dev -t $(IMAGE) .

# TO DO: build production mode, to be server as HTML and node as a Node.js application
# build-prod: IMAGE=devopness-web-prod
# build-prod: ## Build image the way it will be used in production
# 	@docker build -f Dockerfile-prod -t $(IMAGE) .
#     "docker:build-as-html": "docker build -f Dockerfile-prod . -t devopness-web",

dev: TAG=dev
dev: ## Start development environment
	$(info Starting development environment...)
	docker compose up -d

# TO DO: run production mode from a container
# prod: build-prod ## Start application in production mode, serving HTML content through a web server
# 	@docker run --rm \
# 	-v $(PWD):/app \
#   -p 3000:3000
# 	-...

shell-dev: ## Run a container using dev-tools image for ad-hoc tasks and debugging
	@docker run --rm \
   -v $(PWD):/app \
	-it \
	--name shell_dev_container $(IMAGE):$(TAG) \
	/bin/bash

test: build-dev ## Run tests using dev image. Useful to reproduce CI/CD failed pipelines
	@docker run --rm \
	-v $(PWD):/app \
	--name web_dev_container $(IMAGE):$(TAG) \
	yarn && yarn test

help: ## Show this help.
# `help' function obtained from GitHub gist: https://gist.github.com/prwhite/8168133?permalink_comment_id=4160123#gistcomment-4160123
	@echo Devopness Web App - Dev environment
	@echo
	@awk 'BEGIN {FS = ": .*##"; printf "\nUsage:\n  make \033[36m\033[0m\n"} /^[$$()% 0-9a-zA-Z_-]+(\\:[$$()% 0-9a-zA-Z_-]+)*:.*?##/ { gsub(/\\:/,":", $$1); printf "  \033[36m%-16s\033[0m %s\n", $$1, $$2 } /^##@/ { printf "\n\033[1m%s\033[0m\n", substr($$0, 5) } ' $(MAKEFILE_LIST)

.DEFAULT_GOAL=help
