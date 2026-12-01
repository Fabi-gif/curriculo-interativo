# Currículo interativo · Fabiana Nascimento

Escolhi meu currículo como primeiro projeto do meu GitHub porque queria reunir minha experiência em um site com a minha cara.

![Capturas reais do currículo no desktop em tema claro e no celular em tema escuro](assets/previa.jpg)

[Abrir currículo online](https://fabi-gif.github.io/curriculo-interativo/) · Endereço do projeto após a ativação do GitHub Pages.

## O que explorar

- Filtre as experiências por área para encontrar trabalhos de front-end, testes, IA generativa ou suporte.
- Alterne entre os temas claro e escuro. A primeira visita acompanha o aparelho e o navegador guarda a escolha manual.
- No celular, use os atalhos para experiência e formação. O PDF inclui links para LinkedIn e GitHub.
- Na publicação em `fabi-gif.github.io`, o rodapé oferece acesso ao código deste currículo.

## Abrir

Abra `index.html` no navegador. A aplicação, a arte, o PDF público e o React estão incluídos e funcionam offline. Os links para GitHub e LinkedIn precisam de internet.

## Publicar no GitHub Pages

1. Crie um repositório público chamado `curriculo-interativo`.
2. Extraia o ZIP e envie os arquivos e pastas extraídos à raiz do repositório. O arquivo `index.html` deve ficar na raiz, ao lado de `app.js`, `dados.js` e `style.css`. Preserve as pastas `assets` e `vendor`.
3. Em **Settings → Pages**, selecione **Deploy from a branch**, escolha **main** e **/ (root)** e salve. Aguarde a publicação e copie o endereço exibido pelo GitHub.
4. Cole o endereço em **About → Website** no repositório e no README do seu perfil `Fabi-gif/Fabi-gif`. Em seu perfil, use **Customize your pins** para destacar o projeto.

## Onde editar

- `index.html` contém a apresentação, os links e a formação.
- `style.css` reúne as cores, o layout e as regras para telas menores.
- `tema.js` aplica o tema do aparelho e guarda a preferência manual.

- `dados.js` concentra tecnologias e experiências.
- `app.js` controla os filtros por área de atuação.
- `assets/curriculo-fabiana.pdf` é a versão pública do currículo, com LinkedIn como contato.
- React e React DOM 18.3.1 estão em `vendor/` com a licença MIT. Distribuições de produção provenientes de WordPress/WordPress, tag 6.8.1, em wp-includes/js/dist/vendor.

Para gerar o HTML que pode ser enviado como arquivo único, execute `npm run exportar` após editar os arquivos acima. O comando cria `curriculo-fabiana.html` na raiz do projeto. O GitHub Pages usa `index.html`.

## Testes

Com Node.js 18 ou superior, rode `npm run test:offline`. Para executar os mesmos casos com Jest, rode `npm install` e `npm test`. Os testes cobrem a filtragem e o total de experiências.
