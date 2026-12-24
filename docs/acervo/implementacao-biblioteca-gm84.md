# Biblioteca Técnica GM84 — implementação

## Objetivo
Acervo digital hospedado na infraestrutura Hostinger da Garage Medina, com consulta interna de PDFs, pesquisa e download apenas quando permitido.

## Estrutura de arquivos
- `index.html`: interface pública da biblioteca.
- `catalogo.json`: catálogo de veículos, categorias e registros documentais.
- `arquivos/<veiculo>/<ano>/<categoria>/`: destino dos PDFs autorizados.
- `docs/acervo/`: políticas, inventário, metadados e evidências.

## Regras de publicação
1. Nenhum PDF entra em produção/homologação sem origem identificada e autorização de hospedagem/distribuição registrada.
2. Acesso público só para documentos com licença ou autorização compatível.
3. Documento restrito/licenciado não será publicado como arquivo aberto.
4. Cada PDF deve ter título, modelo, geração, ano, versão, motor quando aplicável, edição, idioma, titular, fonte, licença, data de validação e SHA-256.
5. Não extrapolar aplicação entre anos, versões ou motores.
6. Não remover marcas d'água, avisos ou mecanismos de proteção.
7. O catálogo pode mostrar registros em pesquisa sem oferecer arquivo.

## Fluxo de ingestão
1. Receber o arquivo original e evidência de direitos.
2. Conferir integridade, legibilidade e correspondência técnica.
3. Aplicar OCR quando permitido e necessário.
4. Calcular SHA-256.
5. Armazenar em `arquivos/<veiculo>/<ano>/<categoria>/`.
6. Registrar o documento em `catalogo.json`.
7. Testar visualização, download e cabeçalhos HTTP.
8. Fazer backup e registrar versão.

## Estado inicial
O catálogo inicial contém as seis famílias planejadas e dez categorias. A lista de documentos publicados começa vazia, pois ainda não há PDFs com autorização de redistribuição comprovada.
