# ===========================================================================
#  Reus // Tarragona 2077 · dreceres
#  Si el teu usuari no necessita sudo per docker:  make up DOCKER=docker
# ===========================================================================
DOCKER ?= sudo docker

.DEFAULT_GOAL := help
.PHONY: help up down restart logs ps port doctor dev url

help:
	@echo "make up        arrenca el stack en segon pla (sobreviu a tancar la terminal)"
	@echo "make down      atura i elimina els contenidors"
	@echo "make logs      logs en directe"
	@echo "make ps        estat dels contenidors"
	@echo "make port      port real del panell al teu equip"
	@echo "make doctor    diagnòstic complet (ports, versions, API)"
	@echo "make dev       desenvolupament amb Node (backend + frontend)"
	@echo ""
	@echo "Si docker no necessita sudo:  make up DOCKER=docker"

up:
	$(DOCKER) compose up -d --build
	@echo ""
	@echo "Panell publicat a:"
	@$(DOCKER) port reus-anime-frontend || true
	@echo "API:"
	@$(DOCKER) port reus-anime-backend || true
	@echo ""
	@echo "Obre el port de l'esquerra de '->' al navegador i fes Ctrl+Shift+R."

down:
	$(DOCKER) compose down

restart:
	$(DOCKER) compose down
	$(DOCKER) compose up -d --build

logs:
	$(DOCKER) compose logs -f --tail=80

ps:
	$(DOCKER) compose ps

port:
	@$(DOCKER) port reus-anime-frontend

doctor:
	@bash scripts/doctor.sh

dev:
	@echo "Terminal 1:  cd backend  && npm install && npm run dev    # :5000"
	@echo "Terminal 2:  cd frontend && npm install && npm run dev    # :5173"
