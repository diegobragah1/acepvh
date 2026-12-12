# Validação da aba ACE em Cards — 11/12/2026

## Celular e computador

Execução real de `node scripts/e2e_smoke.mjs` com Chrome headless sobre o build de produção. Viewports: computador 1280×800 e celular 320×640. As oito abas renderizaram, sem erros de console ou exceções. A aba Cards carregou a imagem inicial, avançou para 2/264, saltou ao módulo 10 e atingiu 264/264 com Próximo desabilitado. Anterior estava desabilitado no primeiro card e habilitado no último. Nenhuma rolagem horizontal nos dois tamanhos. Verificação em navegador emulado; não representa teste físico em todos os dispositivos.

Os 264 WebP foram conferidos por contagem e assinatura do formato. Ordem: PDFs 1 a 10 e páginas em sequência. Não houve auditoria textual das imagens por esta verificação funcional.

## Publicação

Commit `0ef3d84bc6ddaff3cf6a7832c8ffbc15500138a2` enviado a `main`. Workflow [48919148444](https://github.com/diegobragah1/acepvh/actions/runs/48919148444) concluído com sucesso. A imagem final `https://diegobragah1.github.io/acepvh/cards-ace/10/018.webp` respondeu HTTP 200 após a publicação.

## Testes do projeto

Antes da publicação dos cards: 61 testes, TypeScript, build e verificação dos artefatos passaram. As correções editoriais posteriores exigem sua própria sincronização e validação.
