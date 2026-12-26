# marketing/ — saídas do HandsOff OS

Tudo que as skills de marketing produzem cai aqui. Skills do HandsOff OS já sabem onde salvar — você raramente precisa criar pasta manualmente.

## Estrutura padrão

```
marketing/
├── conteudo/                    saídas do /handsoff-os:carrossel e /handsoff-os:publicar-tema
│   └── <tipo>-<tema>-<YYYY-MM-DD>/
│       ├── carrossel.html
│       ├── render.js
│       ├── instagram/slide-XX.png
│       ├── legenda.md
│       └── legenda-linkedin.md
│
├── seo/                         saídas do /handsoff-os:seo (8 passos)
│   ├── 01-pesquisa-demanda.md
│   ├── 02-analise-concorrencia.md
│   ├── 03-google-meu-negocio.md
│   ├── 04-otimizacao-on-page.md
│   ├── 05-estrategia-conteudo.md
│   ├── 06-google-ads.md
│   ├── 07-checklist-monitoramento.md
│   └── 08-geo-otimizacao-ia.md
│
├── campanhas/                   saídas do /handsoff-os:anuncio-google e /handsoff-os:relatorio-ads
│   ├── google-ads-<YYYY-MM-DD>/  CSVs prontos pra importar
│   └── relatorios/               relatórios semanais
│
└── avaliacoes-google/           histórico do /handsoff-os:responder-avaliacoes (opcional)
```

## Como funciona

- **`/handsoff-os:carrossel` ou `/handsoff-os:publicar-tema`** → cria pasta em `conteudo/<tipo>-<tema>-<data>/`
- **`/handsoff-os:seo`** → preenche os 8 arquivos numerados em `seo/`
- **`/handsoff-os:anuncio-google`** → cria pasta em `campanhas/google-ads-<data>/` com CSVs
- **`/handsoff-os:relatorio-ads`** → cria arquivo em `campanhas/relatorios/<data>-relatorio.md`
- **`/handsoff-os:responder-avaliacoes`** → opcionalmente salva histórico em `avaliacoes-google/`

## Versionamento

Tudo aqui versiona no git pelo `/handsoff-os:salvar`. Útil pra comparar evolução de SEO entre meses, rever copies antigas, ou recuperar peça depois de mexer no Insta.
