# Mapa de Carreira

Página de portfólio e planejamento profissional orientada por dados, com conteúdo carregado dinamicamente de um arquivo JSON. O objetivo técnico é separar conteúdo, apresentação e comportamento para facilitar a manutenção.

## Tecnologias e arquitetura

- **HTML:** marcação e estrutura da página.
- **CSS e Bootstrap:** apresentação e temas visuais.
- **JavaScript:** carregamento assíncrono via `fetch` e renderização dos dados.
- **JSON:** fonte editável de informações sobre trajetória, habilidades e idiomas.

## Executar localmente

Como a página carrega JSON por HTTP, utilize um servidor local em vez de abrir diretamente o arquivo HTML. Na pasta do repositório, uma opção com Python 3 instalado é:

```bash
python -m http.server 8000
```

Acesse `http://localhost:8000`. Também é possível utilizar uma extensão de servidor local no VS Code.

## Estrutura

```text
mapa-de-carreira/
├── index.html
├── README.md
├── curriculo.pdf
└── assets/
    ├── data/
    │   └── carreira.json
    ├── js/
    │   └── carreira-json.js
    ├── css/
    │   └── bootstrap-*.css
    └── images/
        └── profile.png.jpeg
```

## Manutenção

Atualize `assets/data/carreira.json` para adequar os textos ao planejamento de carreira. O conteúdo representa uma trajetória planejada e deve ser mantido consistente com a experiência profissional e acadêmica efetivamente concluída.

Revise os dados de contato e o currículo antes de distribuir ou reutilizar o projeto. Esta revisão documenta a estrutura técnica; não altera os dados do perfil nem valida o conteúdo do PDF.
