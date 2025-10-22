# Makefile

PORT=8000

# Génère le site statique
build:
	@echo "🛠️  Génération du site..."
	node build.js

# Lance le serveur local + ouvre automatiquement le navigateur (macOS)
serve:
	@echo "🌐 Serveur disponible sur http://localhost:$(PORT)"
	cd dist && python3 -m http.server $(PORT) & \
	sleep 1 && open http://localhost:$(PORT)

# Build + Serve
start: build serve

# Supprime le dossier dist/
clean:
	@echo "🧹 Suppression du dossier dist/"
	rm -rf dist
