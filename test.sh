
#!/usr/bin/env bash
set -e

echo "test partiel novacart"

echo
echo "1. Verification des conteneurs"
docker compose ps

echo
echo "2. Verification API"
curl -f http://localhost:8080/health

echo
echo "3. Lecture produits"
curl -f http://localhost:8080/products


echo
echo "4. Creation produit"

curl -f -X POST http://localhost:8080/products \
  -H "Content-Type: application/json" \
  -d '{"name":"Produit Test NovaCart","price":19.99}'

echo
echo "5. Tests termines"
echo

echo "6. Arret des conteneurs"
docker compose down
