.PHONY: network build up deploy-build deploy deploy-down deploy-stack deploy-stack-rm deploy-network deploy-push deploy-tag deploy-pull

default:
	docker compose up

network:
	docker network create -d bridge suno-network

build:
	docker compose -f docker-compose.yml build

up:
	docker compose -f docker-compose.yml up

down:
	docker compose -f docker-compose.yml down

deploy-network:
	docker network create -d overlay suno-app-network

deploy-build:
	buildx build --platform linux/amd64,linux/arm64 . -t deploy-suno-app -f ./deploy/Dockerfile

deploy-tag:
	docker tag deploy-suno-app:latest tarekmonjur/suno:latest

deploy-push:
	docker login
	docker push tarekmonjur/suno:latest

deploy-pull:
	docker login
	docker pull tarekmonjur/suno:latest

deploy:
	docker compose -f deploy/docker-compose-test.yml up -d

deploy-down:
	docker compose -f deploy/docker-compose-test.yml down

deploy-stack:
	docker stack deploy -c deploy/docker-compose.yml suno-app-stack --with-registry-auth

deploy-stack-rm:
	docker stack rm suno-app-stack