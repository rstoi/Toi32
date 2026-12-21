# Toi32 · Laboratório de demonstrações

Aplicativo de estudo da notação Toi32, de Renato Toi e Baita Aceleradora. Cada roteiro apresenta uma conclusão, os apoios escolhidos e a regra que permite passar de um passo ao seguinte.

[Laboratório](https://toi32.baita.ac/) · [Notas ilustradas](dist/nota.pdf)

## Riemann e números pares · material complementar

[Mapa com 16 marcos e situação da verificação Lean](docs/riemann.md) · [Dados em JSON](docs/riemann.json) · [Leitor interativo para baixar](https://raw.githubusercontent.com/rstoi/Toi32/main/docs/leitor.html)

Salve o leitor como `leitor.html` e abra no navegador. Ele funciona localmente, sem instalação. Escolha um marco para consultar a fonte ou abrir um módulo `.lean` do seu computador. Experimente a soma dos pares e exporte cada mapa em Markdown ou JSON. Para compartilhar a justificativa pessoal, marque a opção de incluí-la na exportação.

Na versão deste repositório, abra **Leitor e verificação Lean** no menu ou use `/lean.html#G` no servidor local. A página permite consultar um arquivo de até 5 MiB e conferir o nome na linha indicada. A opção **Exportar mapa** existe nos sete casos. O leitor oferece também a versão ampliada de Riemann. O site público tem ciclo de publicação independente.

## Como ler e usar Toi32

[Guia interativo](https://toi32.baita.ac/notacao.html) · [Guia em PDF](dist/BAITA_Toi32_Guia_Notacao.pdf)

Leia **Q ← A + T** como “Q usa A e T”. A seta aponta para a conclusão. O sinal + reúne afirmações que sustentam o passo. As letras são locais a cada caso. Em mapas maiores, … pode indicar premissas que precisam ser consultadas na fonte.

No exemplo dos ímpares, A identifica a borda de um quadrado como 2k − 1 = k² − (k − 1)². T cancela os quadrados intermediários. Para obter Q, substitua os termos pela expressão de A e aplique T de 1 até n. Restam n² − 0². Se começar em 3, sobram n² − 1². Para n = 4, compare 1 + 3 + 5 + 7 = 16 com 3 + 5 + 7 = 15.

Use o mapa para localizar uma dúvida, explicar uma passagem ou identificar onde uma hipótese foi usada. A justificativa precisa explicitar a regra e suas condições. O roteiro seleciona apoios e pode omitir detalhes. Para recuperar integralmente uma prova é preciso preservar os dados e o procedimento de reconstrução.

## Percursos de estudo

| Caso | Roteiro | Alcance |
|---|---|---|
| Soma dos ímpares | Q ← A + T | Prova por diferença de quadrados |
| Números triangulares | S ← D + R | Prova por duplicação |
| Soma dos pares | E ← D + S | Prova por duas escadas de peças |
| Pitágoras | P ← C + M | Prova por áreas |
| Fermat | F ← R + W | Esboço com resultados externos |
| Poincaré | P ← H + G | Analogia com laços em superfícies |
| Riemann | RH ← G + Z | Pontos hipotéticos e leitura de 16 marcos em Lean |

Em cada caso, selecione **Entenda este roteiro** para abrir o mapa comentado. Em **Soma dos pares**, compare as duas cores das fileiras com o caso dos números triangulares.

## Execução local

Com Python 3, a partir da raiz do projeto, execute

```sh
python3 -m http.server 8080 --bind 127.0.0.1 --directory dist
```

Abra [o laboratório local](http://127.0.0.1:8080/). Os arquivos estáticos já incluem as fontes, os diagramas e seis modelos de notas em PDF. A sétima nota, dos pares, oferece impressão pelo navegador e captura a configuração escolhida. Use HTTP para permitir que o navegador carregue os modelos de PDF.

## Testes

Com Node.js 24, execute

```sh
node verificar.cjs
```

A verificação cobre as combinações dos controles e a correspondência dos parâmetros com os diagramas das notas. Os testes de interface e a revisão das hipóteses matemáticas são etapas separadas.

### Conferência do mapa de Riemann

Com a [edição compacta de referência](https://github.com/lsernau/grh-lean/tree/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact) no computador, execute a partir da raiz deste projeto

```sh
node extrair-lean.cjs /caminho/para/grh-compact/src > mapa.json
```

O programa lê os nomes e as expressões finais dos cinco teoremas em Main.lean, localiza os tipos em Statements.lean e confere os nomes dos 16 marcos. Os identificadores curtos, as explicações, as referências e a seleção pedagógica vêm de `docs/riemann.json`. A extração textual vale para esta edição e pressupõe a revisão indicada. Ela não verifica o conteúdo completo dos arquivos nem substitui o compilador Lean.

## Manutenção

O conteúdo está em `dist/casos.js`. As funções em `dist/grafico.js` e `dist/notas.js` geram os diagramas da tela e das notas. Para reconstruir os PDFs em Linux, instale as dependências abaixo e disponibilize as fontes Inter e DejaVu Sans nos caminhos de `gerar_notas.py`. A licença da fonte Inter está em [OFL.txt](dist/OFL.txt).

```sh
python3 -m venv .venv
.venv/bin/python -m pip install reportlab==4.4.10
npm install --no-save --package-lock=false sharp@0.35.6
.venv/bin/python gerar_notas.py
.venv/bin/python gerar_guia.py
node verificar.cjs
```

Para hospedar, sirva somente o conteúdo de `dist/`. O repositório contém uma cópia independente da versão do aplicativo. Alterações no GitHub não chegam automaticamente ao site.

## Privacidade e referências

O caderno e o progresso ficam no navegador, separados por domínio. Ao trocar de domínio, exporte suas anotações para manter uma cópia em texto. As perguntas para o agente só saem do aplicativo quando o estudante as compartilha. As referências matemáticas estão em cada percurso e nas notas em PDF.
