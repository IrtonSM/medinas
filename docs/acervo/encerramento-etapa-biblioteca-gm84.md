# GM84 — Encerramento da etapa de formação e apresentação do acervo

**Data:** 24/12/2026  
**Branch:** redesign-premium-prototype  
**Status:** etapa de pesquisa e estruturação concluída; publicação em Hostinger pendente de autorização operacional.

## Entrega

A Biblioteca Técnica GM84 está estruturada com:

- 6 famílias de veículos;
- 10 categorias técnicas;
- 28 referências externas registradas nos lotes 02, 03 e 04;
- busca textual e filtro de referências;
- links para consulta diretamente na fonte;
- separação entre documentos publicados e referências externas;
- avisos de procedência e direitos de reprodução.

## Como ficará a experiência no site

1. **Cabeçalho GM84:** navegação para Veículos, Categorias, Referências e Critérios.
2. **Hero da biblioteca:** título “Conhecimento que fica na garagem”, resumo da proposta e contadores.
3. **Catálogo de veículos:** cartões de Gol, Voyage, Parati, Saveiro, Santana/Quantum e Kombi, com geração e período catalogado.
4. **Categorias técnicas:** dez áreas, de manuais do proprietário a guias autorais GM84.
5. **Referências gratuitas:** listagem pesquisável com título, aplicação, conteúdo, disponibilidade, situação de direitos e link para a fonte externa.
6. **Visualizador PDF:** reservado a documentos que venham a ser autorizados e hospedados pela Garage Medina.
7. **Critérios editoriais:** aviso de que disponibilidade gratuita não equivale a autorização de redistribuição.

## Integridade e direitos

- O catálogo contém 28 referências de pesquisa, mas **zero documentos publicados**.
- As referências com direitos não esclarecidos permanecem como links externos (LINK_ONLY).
- Nenhum PDF de terceiros foi copiado para a Hostinger ou incorporado ao repositório.
- Não foram criadas alegações de licença OEM ou autorização de republicação sem evidência.
- O catálogo mantém separadas as referências de consulta e os documentos efetivamente publicados.

## Arquivos principais

- homologacao/acervo/index.html — interface da biblioteca.
- homologacao/acervo/catalogo.json — dados dos veículos, categorias e referências.
- docs/acervo/formacao-acervo-lote-01.md a lote-04.md — trilha de pesquisa e evidências.
- docs/acervo/implementacao-biblioteca-gm84.md — arquitetura e fluxo de ingestão.

## Pendência antes de ficar visível no domínio

As alterações estão no branch de protótipo do GitHub. Para refletir a nova versão na URL de homologação da Hostinger, é necessário publicar os arquivos atualizados index.html e catalogo.json no diretório correspondente. **Produção permanece intocada.**

Após o envio, validar carregamento do JSON, filtros, links externos, responsividade e ausência de PDFs não autorizados.
