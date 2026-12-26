# Stellamon: The Missing Note

RPG de criaturas da Stella Region. Corre no browser, sem instalação e sem servidor.

## Jogar

Abre `index.html` através de um servidor estático. Por exemplo:

```
python3 -m http.server 8000
```

e vai a `http://localhost:8000`. Também funciona em GitHub Pages ou Vercel, servindo a raiz do repositório.

## Progresso guardado

O progresso fica no browser, em dois sítios:

- `localStorage`, para arrancar depressa.
- IndexedDB (base `stellamon`, tabela `kv`), como cópia mais resistente.

Ao arrancar, o jogo junta as duas cópias e fica com a gravação mais recente de cada um dos três espaços. O progresso é por browser e por endereço: não passa entre dispositivos.

## Instalar no telemóvel

O jogo tem manifesto de app (`manifest.webmanifest`) e ícones em `icons/`. Num endereço `https`, o browser deixa instalá-lo: em Android, "Instalar app" ou "Adicionar ao ecrã principal"; em iPhone, Partilhar e "Adicionar ao ecrã principal". Abre em ecrã inteiro, sem a barra do browser.

Não há modo offline: o jogo precisa de rede para carregar.

## Pastas

- `m/`: modelos 3D das criaturas.
- `mus/`: músicas.
- `it/`: imagens dos objetos e o logótipo.
- `f/`: tipos de letra.
- `icons/`: ícones da app instalada.

Os ficheiros `.js` da raiz são o jogo já montado para servir.
