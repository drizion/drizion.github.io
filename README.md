# drizion.github.io

Home pessoal do Drizion (Gabriel da Silva), publicada em https://drizion.github.io/ pelo GitHub Pages (branch `main`, pasta raiz).

Site estático: HTML, CSS e um pouco de JS, sem build.

| Arquivo | Para quê |
|---|---|
| `index.html` | Página única (apresentação, projetos, sobre, contato) e metatags de SEO/prévia |
| `style.css` | Estilos; cores e fontes ficam nas variáveis do `:root` |
| `script.js` | Atualiza o ano do rodapé |
| `og-image.png` | Miniatura 1200x630 para WhatsApp, Instagram, X etc. Gerada a partir de `scripts/og.html` |
| `favicon.svg`, `robots.txt`, `sitemap.xml` | Ícone e SEO |

## Ver localmente

```
python -m http.server 8000
```

Depois abra http://localhost:8000/.

## Regerar a miniatura

Edite o texto em `scripts/og.html` e tire uma captura de 1200x630, por exemplo com o Chrome:

```
chrome --headless=new --hide-scrollbars --window-size=1200,630 --virtual-time-budget=8000 --screenshot=og-image.png scripts/og.html
```
