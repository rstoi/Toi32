# Riemann · Da notação à declaração Lean

Renato Toi · Baita Aceleradora · 20/12/2026

[Mapa estruturado em JSON](riemann.json) · [Leitor local](leitor.html) · [Experimento de simetria](https://toi32.baita.ac/#riemann)

**Por que um par de pontos simétricos não basta?** Os pontos com partes reais 0,3 e 0,7 respeitam a simetria. Se representassem zeros não triviais de zeta, o ponto à direita contrariaria G. O aplicativo usa posições hipotéticas. A exclusão vem de um argumento matemático.

## Como seguir a prova

Leia **RH ← G + Z** como “RH usa G e Z”. O lado direito indica apoios selecionados. Para voltar à fonte, selecione o nome da declaração em cada marco. Os números de linha pertencem à edição compacta de grh-lean, revisão `72fead102f663d5c7a407964a13dc0cf9d977207`.

| Roteiro | Passagem |
|---|---|
| [RH ← G + Z](#marco-rh) | Concluir RH |
| [G ← E + L1](#marco-g) | Excluir zeros à direita |
| [E ← S + P + W + R](#marco-e) | Estimar o erro |
| [S ← U + C](#marco-s) | Comparar as cotas |
| [U ← A + B](#marco-u) | Limitar o covolume por cima |
| [C ← K1 + K2](#marco-c) | Obter a cota inferior |
| [L1 ← R](#marco-l1) | Aplicar o critério unilateral |

A expressão abreviada `G ← U + C + E + L1` aproxima temas que aparecem em níveis diferentes. U e C se encontram em S. A cota E usa S, P, W e R. Só então E fornece a estimativa pedida por L1 na aplicação em G.

## Situação da verificação

- **Prova original.** A Lean FRO e a Mathlib Initiative certificaram em 21/11/2026 o enunciado e a prova de RH de Levent Alpöge publicada em 20/11/2026.
- **Edição compacta.** Andrew Sutherland (MIT) registrou a compilação, a comparação dos cinco enunciados e as verificações independentes. A versão de referência usa Lean 4.35.0 e Mathlib 56a00585. Os três axiomas reportados são `propext`, `Classical.choice` e `Quot.sound`.
- **Toi32.** Os resumos orientam a leitura e exigem revisão humana. Conferimos as posições de 16 declarações e os cinco teoremas principais. A equipe do laboratório não repetiu a compilação de Lean nesta etapa. O manual de tamnd descreve a versão original, cuja organização difere da reescrita compacta.

## Cinco declarações de Main.lean

| Linha | Declaração | Tipo | Nomes usados na expressão final |
|---|---|---|---|
| 4 | [riemannHypothesis](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/Main.lean#L4) | [RiemannHypothesis](https://leanprover-community.github.io/mathlib4_docs/Mathlib/NumberTheory/LSeries/RiemannZeta.html#RiemannHypothesis) | RH ← Z + G |
| 6 | [riemannZeta_eq_zero_re](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/Main.lean#L6) | [RiemannZetaZerosOnLine](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/Statements.lean#L3) | ZETA ← RH |
| 8 | [LFunction_ne_zero_of_half_lt_re](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/Main.lean#L8) | [DirichletLNonvanishingRightOfHalf](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/Statements.lean#L6) | NV ← G |
| 10 | [LFunction_eq_zero_re](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/Main.lean#L10) | [DirichletLZerosOnLine](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/Statements.lean#L10) | DIR ← D + G |
| 12 | [LFunction_eq_zero_re_of_isPrimitive](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/Main.lean#L12) | [PrimitiveDirichletLZerosOnLine](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/Statements.lean#L14) | PRIM ← DIR |

A ordem dos nomes na expressão Lean mostra que Z recebe G como argumento. O sinal + na notação reúne os apoios. ZETA é o enunciado por extenso, NV trata da não anulação, DIR trata da faixa aberta e PRIM restringe DIR aos caracteres primitivos.

## Marcos e condições de leitura

Roteiro seletivo de 16 marcos. D é um ramo paralelo. Diretas indica as referências entre os marcos no recorte Toi32 4.0. Um apoio didático pode ser uma hipótese recebida como argumento. Z e D recebem uma hipótese que G fornece nas linhas 4 e 10 de Main.lean. G também cita R diretamente. Cada nome vale no contexto deste caso.

<a id="marco-a"></a>

### A ← … · Limitar as normas

A construção fornece formas curtas. Ainda é preciso mostrar que há direções independentes suficientes.

[Data.short_forms · New/Endgame/ShortAndEnough.lean @138–168](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Endgame/ShortAndEnough.lean#L138-L168)

Apoios do roteiro · fora do recorte  
Referências diretas entre os marcos · nenhuma

<a id="marco-b"></a>

### B ← … · Cobrir o espaço

As translações atingem dimensão próxima da dimensão total D. A diferença precisa entrar na estimativa.

[Data.enough_forms · New/Endgame/ShortAndEnough.lean @173–178](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Endgame/ShortAndEnough.lean#L173-L178)

Apoios do roteiro · fora do recorte  
Referências diretas entre os marcos · nenhuma

<a id="marco-u"></a>

### U ← A + B · Limitar o covolume por cima

Escolha vetores independentes. Controle suas normas por A e o número de direções por B. A cota se refere ao quadrado do covolume, o volume da célula da rede elevado ao quadrado.

[Data.exists_family_covolumeSq_le · New/Endgame/LongForms.lean @78–92](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Endgame/LongForms.lean#L78-L92)

Apoios do roteiro · [A](#marco-a) · [B](#marco-b)  
Referências diretas entre os marcos · [A](#marco-a) · [B](#marco-b)

<a id="marco-k1"></a>

### K1 ← … · Controlar a razão de volumes

Limite a altura do quadrado de uma razão de volumes, sob a hipótese de admissibilidade das torções.

[Data.heightLe_volume_ratio_sq · New/Endgame/LongForms.lean @19–32](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Endgame/LongForms.lean#L19-L32)

Apoios do roteiro · fora do recorte  
Referências diretas entre os marcos · nenhuma

<a id="marco-k2"></a>

### K2 ← … · Controlar a razão inversa

A estimativa para a razão inversa inclui o índice da família de vetores.

[Data.heightLe_volume_rows · New/Endgame/LongForms.lean @39–58](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Endgame/LongForms.lean#L39-L58)

Apoios do roteiro · fora do recorte  
Referências diretas entre os marcos · nenhuma

<a id="marco-c"></a>

### C ← K1 + K2 · Obter a cota inferior

Combine as estimativas das razões opostas e conserve o termo de índice.

[Data.integral_forms_long · New/Endgame/LongForms.lean @63–71](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Endgame/LongForms.lean#L63-L71)

Apoios do roteiro · [K1](#marco-k1) · [K2](#marco-k2)  
Referências diretas entre os marcos · [K1](#marco-k1) · [K2](#marco-k2)

<a id="marco-s"></a>

### S ← U + C · Comparar as cotas

Ao aplicar C à família de U, cancele a altura comum. Preserve o termo das dimensões faltantes. Se h for negativo e n < D, então nh > Dh.

[star_inequality · New/Main.lean @121–145](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Main.lean#L121-L145)

Apoios do roteiro · [U](#marco-u) · [C](#marco-c)  
Referências diretas entre os marcos · [U](#marco-u) · [C](#marco-c)

<a id="marco-p"></a>

### P ← … · Escolher as escalas

Para 0 < ε < 1/100, escolha os dados admissíveis para x suficientemente grande.

[exists_data · New/Data/DataExist.lean @49–108](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Data/DataExist.lean#L49-L108)

Apoios do roteiro · fora do recorte  
Referências diretas entre os marcos · nenhuma

<a id="marco-w"></a>

### W ← … · Ajustar a segunda escala

Basta a existência de um ponto adequado da janela. A estimativa pode falhar em outros pontos.

[IsPolar.exists_window_sub_mul_le · New/Endgame/OneSidedCriterion.lean @73–99](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Endgame/OneSidedCriterion.lean#L73-L99)

Apoios do roteiro · fora do recorte  
Referências diretas entre os marcos · nenhuma

<a id="marco-r"></a>

### R ← … · Definir o erro aritmético

O erro primeError envolve uma soma ponderada e depende do módulo e do primo auxiliar. Ele difere do resto geométrico.

[primeError · New/Endgame/PrimeError.lean @38–39](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Endgame/PrimeError.lean#L38-L39)

Apoios do roteiro · fora do recorte  
Referências diretas entre os marcos · nenhuma

<a id="marco-e"></a>

### E ← S + P + W + R · Estimar o erro

Use S para controlar o resto e P e W para ajustar as escalas. Para x suficientemente grande, o erro definido em R admite a cota superior x^(8ε − 1/2). A estimativa é unilateral.

[eventually_primeError_le_rpow · New/Main.lean @149–167](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Main.lean#L149-L167)

Apoios do roteiro · [S](#marco-s) · [P](#marco-p) · [W](#marco-w) · [R](#marco-r)  
Referências diretas entre os marcos · [S](#marco-s) · [P](#marco-p) · [W](#marco-w) · [R](#marco-r)

<a id="marco-l1"></a>

### L1 ← R · Aplicar o critério unilateral

Sob as hipóteses indicadas para o módulo e a classe invertível, uma cota eventual para cada primo da classe exclui zeros da função regularizada quando Re(s) > β.

[entireL_ne_zero_of_primeError_le · New/Endgame/OneSidedCriterion.lean @28–36](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Endgame/OneSidedCriterion.lean#L28-L36)

Apoios do roteiro · [R](#marco-r)  
Referências diretas entre os marcos · [R](#marco-r)

<a id="marco-g"></a>

### G ← E + L1 · Excluir zeros à direita

Para σ > 1/2 escolha ε = (min(σ, 1) − 1/2)/51 e β = 1/2 + 8ε. Então ε < 1/100 e β < σ. Com a mudança de nível, E satisfaz a condição de L1. Exclui-se o polo do caráter principal.

[New.grh · New/Main.lean @174–190](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Main.lean#L174-L190)

Apoios do roteiro · [E](#marco-e) · [L1](#marco-l1)  
Referências diretas entre os marcos · [E](#marco-e) · [L1](#marco-l1) · [R](#marco-r)

<a id="marco-z"></a>

### Z ← G · Usar a equação funcional

A hipótese h recebe G na aplicação final. Para o módulo 1, a ausência de zeros à direita e a equação funcional da zeta completada excluem zeros não triviais à esquerda. A reflexão usada no código é 1 − s.

[New.zeta_zeros_on_line · New/Main.lean @200–204](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Main.lean#L200-L204)

Apoios do roteiro · [G](#marco-g)  
Referências diretas entre os marcos · nenhuma

<a id="marco-rh"></a>

### RH ← G + Z · Concluir RH

Aplique Z a G. Os zeros de zeta considerados têm parte real 1/2. A definição exclui os inteiros pares negativos e o ponto s = 1.

[riemannHypothesis · Main.lean @4–4](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/Main.lean#L4-L4)

Apoios do roteiro · [G](#marco-g) · [Z](#marco-z)  
Referências diretas entre os marcos · [G](#marco-g) · [Z](#marco-z)

<a id="marco-d"></a>

### D ← G · Abrir o ramo de Dirichlet

Usando G como hipótese, conclua que os zeros de funções L na faixa aberta 0 < Re(s) < 1 têm parte real 1/2. Este ramo paralelo é aplicado em Main.lean, linha 10.

[New.zeros_on_line · New/Main.lean @194–196](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/src/New/Main.lean#L194-L196)

Apoios do roteiro · [G](#marco-g)  
Referências diretas entre os marcos · nenhuma

## Fontes

- [Comunicado Lean FRO e Mathlib Initiative, 21/11/2026](https://leanprover-community.github.io/blog/posts/riemann-hypothesis/)
- [Andrew Sutherland, MIT · edição original](https://math.mit.edu/~drew/grh/)
- [Andrew Sutherland, MIT · verificação das edições reescritas](https://math.mit.edu/~drew/shortgrh/)
- [Guia da edição compacta, revisão 72fead10](https://github.com/lsernau/grh-lean/blob/72fead102f663d5c7a407964a13dc0cf9d977207/grh-compact/GUIDE.md)
- [Manual de tamnd · prova original](https://riemann.tamnd.com/proof/)
