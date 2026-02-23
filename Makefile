.PHONY: up dev stop reset logs help

up: ## Primera vez: instala deps, levanta DB + API y arranca
	npm install
	docker compose up -d postgres
	@until docker compose exec postgres pg_isready -U pim -d pimcommerce > /dev/null 2>&1; do sleep 1; done
	docker compose build api
	docker compose up -d api
	npm run dev:all

dev: ## Arranca frontend (Vite :8080) + backend (Laravel :3001)
	npm run dev:all

stop: ## Para todos los contenedores
	docker compose down

reset: ## Reset BD (elimina volumen + re-seed)
	docker compose down -v
	docker compose up -d postgres
	@until docker compose exec postgres pg_isready -U pim -d pimcommerce > /dev/null 2>&1; do sleep 1; done

logs: ## Logs de todos los contenedores
	docker compose logs -f

help: ## Muestra esta ayuda
	@grep -E '^[a-zA-Z_-]+:.*?## .*$$' $(MAKEFILE_LIST) | \
		awk 'BEGIN {FS = ":.*?## "}; {printf "  \033[36m%-12s\033[0m %s\n", $$1, $$2}'

.DEFAULT_GOAL := help
