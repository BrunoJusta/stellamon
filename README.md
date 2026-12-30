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
- `mus/`: músicas. Rita, Edgar, Francisca, Gustavo e Dona Aurora têm tema
  de combate próprio, escolhido pelo nome em `musicas.js` (`TEMA`).
- `it/`: imagens dos objetos e o logótipo.
- `f/`: tipos de letra.
- `icons/`: ícones da app instalada.

Os ficheiros `.js` da raiz são o jogo já montado para servir.

## Luz de Stella (versão gráfica 3)

O novo visual fica ativo por defeito. Para comparar, abre o mesmo endereço
com `?v3=0` no fim (por exemplo, `http://localhost:8000/?v3=0`).
O atalho antigo `?v2=0` desativa os dois conjuntos de efeitos.

O ficheiro `luz.js` contém o céu animado, a paleta, as flores de Vianela
e o cálculo das sombras de contacto. Estas sombras precisam de WebGL 2
e ficam desligadas em dispositivos com ponteiro principal tátil.
O jogo mantém a redução automática de efeitos em telemóveis mais lentos.

Para atualizar, usa o conjunto de ficheiros da mesma versão do repositório. Mantém o mesmo endereço e perfil do
browser para acederes às gravações anteriores.

## Arquitetura (versão gráfica 4)

As peças de arquitetura são geradas em `arquitetura.js`. As casas simplificadas
(`leve`) conservam o modelo leve. A igreja tem um painel de azulejos alusivo à
lenda de Stella. Os relógios e sinos são decorativos.

| Parâmetros no endereço | Visual |
| --- | --- |
| Sem parâmetros | Luz de Stella e nova arquitetura |
| `?v4=0` | Luz de Stella com os edifícios anteriores |
| `?v3=0` | Visual anterior às duas atualizações |

Para comparar, recarrega o jogo com o parâmetro desejado. No ecrã inicial
vêem-se os telhados e a igreja de Vianela. No jogo, segue a calçada até
ao chafariz para ver as portadas, as varandas e as bancas do mercado.

## Detalhes locais

O módulo `lugares.js` acrescenta hortênsias e revestimento ao chafariz de Vianela,
cerâmica ao mercado de Barcela, sacadas e treliças a Ribera e quintas, xisto
e uma parreira a Dourin. Usa `?semLugares` para comparar apenas esta camada.
As quintas ao fundo são elementos de cenário.

## Património e trilhos

- `patrimonio.js` modela a Torre dos Clérigos de Ribera.
- `povoacoes.js` acrescenta elementos locais às fachadas e a monumentos.
- `trilhos.js` contém os pontos de passagem das rotas 1 a 11. As curvas
  determinam o desenho do caminho, a faixa de relva baixa e o minimapa.
  As colisões e as zonas de encontro continuam a ser definidas pelos mapas.
- `?semTrilhos` repõe os percursos anteriores. `?semPatrimonio` repõe também
  a torre e as fachadas anteriores. Recarrega o jogo para aplicar a escolha.
