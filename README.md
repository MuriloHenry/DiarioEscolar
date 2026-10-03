# Diario Escolar

Site estático em espanhol, com botão de tradução para português, que funciona como um diário das atividades escolares do ano.

Online: https://murilohenry.github.io/DiarioEscolar/

## O que faz

Página única com as seções:

- Vídeo cantando em espanhol (YouTube incorporado)
- Biografia
- Gincana escolar (atividade destaque, participação e sugestões)
- Festa junina
- Atividade na natureza (com link para foto no Flickr)
- RPG criado nas aulas de espanhol (com link para o formulário do jogo)
- Aula interessante (programação em C++ com Qt Creator)

O botão no topo alterna todo o texto entre **espanhol** (padrão) e **português**, trocando o conteúdo de cada seção via JavaScript.

## Como rodar

Não precisa de build nem servidor: abra o `index.html` no navegador.

```bash
# ou, se preferir servir localmente:
python -m http.server 8000
# e acesse http://localhost:8000
```

## Requisitos

- Qualquer navegador moderno
- Conexão com a internet para carregar o vídeo do YouTube

## Estrutura

```
index.html   # conteúdo da página (em espanhol)
style.css    # estilos
script.js    # textos em PT/ES e lógica do botão de tradução
images/      # fotos usadas nas seções
```

## Contexto

Atividade da matéria de Espanhol.
