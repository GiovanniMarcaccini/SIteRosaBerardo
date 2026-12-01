# Site Rosa Berardo

Site estático (HTML/CSS/JS), publicado na Vercel a partir da branch `main`.
Todo push para `main` atualiza o site no ar.

> Edite **somente esta pasta** (`site/RosaBerardo`). A pasta `site/` de fora é uma cópia antiga
> e não vai para o ar.

## Estrutura

```
index.html            Home
a-cineasta.html       A Cineasta
galeria.html          Galeria
revistas.html         Revistas
filmografia.html      Filmografia
imprensa.html         Imprensa
contato.html          Contato

partials/             Cabeçalho e rodapé usados por todas as páginas internas
  header.html           (carregados por assets/js/partials.js)
  footer.html

assets/
  css/                CSS do próprio site
    header.css          menu (fonte, links, menu mobile)
    footer.css          rodapé
    home*.css           estilos só da home
    revistas.css        cards de revistas (home e página Revistas)
  js/
    partials.js         injeta header/footer, marca o link ativo, ano do rodapé
    lang.js             tradução PT / EN / FR
  img/
    logo/               logo, favicon e ícone do celular
    donarosa/           fotos da Rosa
    galeria/            fotos da galeria (por álbum)
    imprensa/           recortes de jornal (docN.webp)
    revistas/           capas das revistas (capaN.webp)
    ui/                 imagens auxiliares de layout
  pdf/                PDFs das revistas (revistaN.pdf)
  vendor/             bibliotecas dos templates — não editar
    modesto/            css, js, fontes e imagens do template Modesto
    wiso/               css, js e fontes do template WISO (A Cineasta e Contato)

docs/                 anotações de desenvolvimento (não vão para o ar)
vercel.json           redirecionamentos dos endereços antigos (/pages/...)
```

## Regras para manter o padrão

- Página nova: copie o `<head>` de uma página parecida, mantenha `<div id="site-header"></div>`
  e `<div id="site-footer"></div>` e carregue `assets/js/partials.js` + `assets/js/lang.js` no fim.
- Menu: altere só em `partials/header.html` — vale para todas as páginas internas
  (a home tem o próprio menu dentro de `index.html`).
- Imagens: use `.webp`, nomes em minúsculas sem espaço (a Vercel diferencia maiúsculas).
- Fotos originais em alta resolução ficam fora do site, em `C:\Works\RosaBerardo\Fotos originais`.
- CSS de template fica em `assets/vendor/`; ajustes do site vão em `assets/css/`.
