# Currículo interativo · Fabiana Nascimento

Escolhi meu currículo como primeiro projeto do meu GitHub porque queria reunir minha experiência em um site com a minha cara.

**[Abrir currículo online](https://fabi-gif.github.io/curriculo-interativo/)**

![Capturas reais do currículo no desktop em tema claro e no celular em tema escuro](assets/previa.jpg)

## O que explorar

- Filtre as experiências por área para encontrar trabalhos de front-end, testes, IA generativa ou suporte.
- Alterne entre os temas claro e escuro. A primeira visita acompanha o aparelho e o navegador guarda a escolha manual.
- No celular, use os atalhos para experiência e formação. O PDF inclui links para LinkedIn e GitHub.
- O rodapé oferece acesso ao código deste currículo.

## Abrir

Abra `index.html` no navegador. A aplicação, a arte, o PDF público e o React estão incluídos e funcionam offline. Os links para GitHub e LinkedIn precisam de internet.

## Publicação

O GitHub Pages publica o conteúdo da raiz da branch `main`.

## Onde editar

- `index.html` contém a apresentação, os links e a formação.
- `style.css` reúne as cores, o layout e as regras para telas menores.
- `tema.js` aplica o tema do aparelho e guarda a preferência manual.
- `dados.js` concentra tecnologias e experiências.
- `app.js` controla os filtros por área de atuação.
- `assets/curriculo-fabiana.pdf` é a versão pública do currículo, com LinkedIn como contato.
- React e React DOM 18.3.1 estão em `vendor/` com a licença MIT. Distribuições de produção provenientes de WordPress/WordPress, tag 6.8.1, em wp-includes/js/dist/vendor.

Depois de editar `dados.js`, execute `npm run atualizar:experiencias` e inclua o `index.html` atualizado no commit. A página já traz a lista de experiências no HTML quando abre. O React ativa os filtros quando o JavaScript está disponível.

Para gerar o HTML que pode ser enviado como arquivo único, execute `npm run exportar` após editar os arquivos acima. O comando cria `curriculo-fabiana.html` na raiz do projeto. O GitHub Pages usa `index.html`.

## Testes

Com Node.js 22 ou superior, rode `npm test`. O comando usa o executor de testes do Node e funciona sem instalar dependências. O GitHub Actions executa os testes em pushes para `main` e pull requests, incluindo a verificação da lista de experiências e do HTML portátil.
