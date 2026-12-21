const casos=[
{
id:'impares',nome:'Soma dos ímpares',titulo:'A soma dos ímpares',area:'Aritmética',tipo:'Prova completa',pergunta:'Por que a soma dos primeiros n ímpares positivos forma um quadrado?',
intro:'Mude o lado do quadrado e conte as peças da nova borda.',ctrl:[['Lado n',1,12,5]],
mapa:'Q A T',passos:[
['A','Conte a borda','k² − (k − 1)² = 2k − 1','Ao passar do lado k − 1 para k, acrescente uma linha com k peças e uma coluna com outras k − 1. O canto já entrou na linha.'],
['T','Cancele os termos','(1² − 0²) + (2² − 1²) + …','Some as diferenças de k = 1 até n. Cada quadrado interno aparece com sinais opostos. Sobram o último quadrado e o zero inicial.'],
['Q','Conclua a soma','1 + 3 + … + (2n − 1) = n²','Substitua cada ímpar pela diferença de A e use o cancelamento T. Para n = 0, a soma vazia também vale 0².']],
limite:'A prova vale para qualquer número inteiro n ≥ 0 de parcelas. Começar por 3 deixa o primeiro quadrado de fora.',
quiz:[['O lado aumenta de 7 para 8. Quantas peças entram?', ['16','15','8'],1,'O canto pertence à linha e à coluna.','São 8 na linha e mais 7 na coluna. A diferença é 64 − 49 = 15.'],['Se F(k) = k² + 5, quanto vale a soma de F(k) − F(k − 1), de 1 até n?', ['n²','n² + 5','n² − 5'],0,'Qual é o valor de F(0)?','Os termos internos desaparecem. Resta F(n) − F(0) = n² + 5 − 5.']],
nota:'Como você explicaria a alguém por que o canto entra uma única vez?',
refs:[['Kansas State University · Outra prova por indução','https://textbooks.cs.ksu.edu/cis301/7-chapter/7_2-algebraex/index.html']]
},
{
id:'triangulares',nome:'Números triangulares',titulo:'Números triangulares',area:'Aritmética',tipo:'Prova completa',pergunta:'Como calcular 1 + 2 + … + n sem somar parcela por parcela?',
intro:'Ajuste o número de fileiras. Duas escadas iguais completam um retângulo.',ctrl:[['Fileiras n',1,12,6]],mapa:'S D R',passos:[
['D','Duplique a escada','S = 1 + 2 + … + n','Na fileira k, há k peças roxas. Gire uma cópia da escada em meia volta. A cópia põe n + 1 − k peças rosas nessa fileira.'],
['R','Meça o retângulo','2S = n(n + 1)','Em qualquer fileira, k + (n + 1 − k) = n + 1. As n fileiras têm a mesma largura e não deixam espaços.'],
['S','Divida em duas partes','S = n(n + 1)/2','O retângulo conta duas cópias da mesma soma. Dividir sua área por dois devolve exatamente a soma inicial.']],
limite:'Para n inteiro positivo, o argumento também vale quando n é ímpar. Um dos dois fatores consecutivos é sempre par.',
quiz:[['A escada com 10 fileiras tem quantas peças?',['100','110','55'],2,'O retângulo mede 10 por 11.','As duas cópias têm 110 peças juntas. Cada escada tem 55.'],['Uma fileira de uma escada com n = 8 tem 3 peças roxas. Quantas são rosas?',['6','5','4'],0,'A largura é n + 1.','A fileira tem 9 posições. A cópia girada ocupa 9 − 3 = 6.']],
nota:'Como a rotação de meia volta ajuda a explicar a divisão por dois?',
refs:[['Wolfram MathWorld · Números triangulares','https://mathworld.wolfram.com/TriangularNumber.html']]
},
{
id:'pitagoras',nome:'Pitágoras',titulo:'O teorema de Pitágoras',area:'Geometria',tipo:'Prova completa',pergunta:'Como quatro triângulos iguais revelam a área do quadrado central?',
intro:'Varie os catetos a e b. A hipotenusa c é o lado da região central.',ctrl:[['Cateto a',1,9,3],['Cateto b',1,9,4]],mapa:'P C M',passos:[
['C','Examine o centro','lado = c','Coloque quatro cópias do triângulo retângulo nos cantos de um quadrado de lado a + b. As quatro hipotenusas são iguais. Cada ângulo interno central é 180° menos os dois ângulos agudos do triângulo, portanto mede 90°.'],
['M','Meça a área externa','(a + b)² = 4(ab/2) + c²','O quadrado maior contém quatro triângulos, cada qual com área ab/2, e o quadrado central de área c².'],
['P','Cancele a área comum','a² + b² = c²','A expansão do lado esquerdo dá a² + 2ab + b². Retire 2ab dos dois lados da igualdade de áreas.']],
limite:'O argumento vale na geometria euclidiana para catetos positivos. O ângulo reto permite encaixar os triângulos nos cantos.',
quiz:[['Se a = 6 e b = 8, qual é o comprimento c?',['14','10','100'],1,'Calcule primeiro a área do quadrado central.','A soma 36 + 64 é a área 100. O lado positivo é 10.'],['O que garante que o centro é um quadrado, além dos quatro lados iguais?',['A cor da região','A igualdade a = b','Os ângulos internos de 90°'],2,'Some os ângulos agudos de um triângulo retângulo.','Os agudos somam 90°. Sobre cada lado externo, sobram 90° para o canto central.']],
nota:'Que parte da prova falharia se os triângulos não fossem retângulos?',
refs:[['Wolfram MathWorld · Teorema de Pitágoras','https://mathworld.wolfram.com/PythagoreanTheorem.html']]
},
{
id:'fermat',nome:'Fermat',titulo:'O último teorema de Fermat',area:'Teoria dos números',tipo:'Esboço da prova',pergunta:'Como a escolha do expoente afeta a igualdade aⁿ + bⁿ = cⁿ?',
intro:'Compare aⁿ + bⁿ com cⁿ. Procure uma igualdade e examine o alcance da busca.',ctrl:[['Base a',1,12,3],['Base b',1,12,4],['Base c',1,12,5],['Expoente n',2,8,3]],mapa:'F R W',passos:[
['R','Suponha uma solução','xᵖ + yᵖ = zᵖ','Para p primo ≥ 5, suponha uma solução em inteiros positivos sem fator comum. A construção de Frey associa a ela uma curva elíptica semiestável sobre os racionais. Pelo resultado de Ribet, no caminho indicado por Frey e Serre, essa curva não seria modular.'],
['W','Aplique a modularidade','semiestável sobre ℚ ⇒ modular','Uma curva modular corresponde a uma forma modular. Wiles e o trabalho de Taylor e Wiles garantem essa correspondência para toda curva elíptica semiestável sobre os racionais.'],
['F','Encontre a contradição','modular e não modular','A mesma curva teria propriedades incompatíveis. Assim, a solução suposta não existe. Todo n > 2 é divisível por 4 ou por algum primo ímpar. Se d divide n, eleve cada base a n/d e use o expoente d. Os casos 3 e 4 têm provas clássicas separadas.']],
limite:'O teorema exclui soluções positivas inteiras para n inteiro maior que 2. O teste de valores é finito. A construção da curva, os teoremas citados e os casos clássicos são resultados externos.',
quiz:[['O que 3³ + 4³ ≠ 5³ demonstra?',['Só exclui essa tripla com n = 3','Prova todo o teorema','Exclui todas as triplas cúbicas'],0,'Quantas triplas entraram na conta?','Outras triplas e outros expoentes exigem um argumento geral.'],['Uma solução com n = 12 produziria uma solução com n = 4. Como?',['Dividindo as bases por 3','Elevando as bases ao cubo','Somando 3 às bases'],1,'Use 12 = 3 × 4.','Se x¹² + y¹² = z¹², então (x³)⁴ + (y³)⁴ = (z³)⁴.']],
nota:'Onde o esboço passa de uma experiência numérica para uma prova por contradição?',
refs:[['Kenneth Ribet · A curva de Frey e a modularidade (PDF)','https://math.berkeley.edu/~ribet/Articles/icfs.pdf#page=5'],['Universidade de Oxford · Wiles e as curvas semiestáveis','https://www.maths.ox.ac.uk/outreach/oxford-mathematics-alphabet/e-elliptic-curves']]
},
{
id:'poincare',nome:'Poincaré',titulo:'A conjectura de Poincaré',area:'Topologia',tipo:'Analogia em 2D',pergunta:'Quando é possível encolher um laço até um ponto sem sair da superfície?',
intro:'Escolha uma superfície e tente contrair o laço destacado. Observe a vista de cima.',ctrl:[['Contração solicitada',0,100,40]],mapa:'P H G',passos:[
['H','Confira as hipóteses','M fechada e simplesmente conexa','Considere uma variedade de dimensão 3 fechada (compacta e sem bordo). Ser simplesmente conexa exige conexão por caminhos e que todo laço possa ser contraído a um ponto dentro do espaço.'],
['G','Use a geometrização','geometrização ⇒ caso esférico','O trabalho de Perelman, a partir do fluxo de Ricci de Hamilton, permite aplicar a geometrização. Usamos como resultado externo a consequência de que, sob H, resta o caso esférico, sem quociente não trivial.'],
['P','Identifique o espaço','M ≅ S³','A conclusão é que M é homeomorfa à 3-esfera, a esfera unitária em quatro coordenadas reais. Há uma correspondência contínua com inversa contínua. A superfície esférica do experimento é S².']],
limite:'A esfera e o toro ilustram laços em duas dimensões. O laço escolhido no toro dá uma volta no furo e não se contrai. Outros laços no toro se contraem. Esta ilustração não prova o teorema em dimensão 3.',
quiz:[['Um laço pequeno se contrai no toro. Isso basta para provar conexão simples?',['Sim, um exemplo basta','Não, a condição vale para todo laço','Sim, se o laço for circular'],1,'Considere também uma volta no furo.','Um único laço impossível de contrair refuta a condição universal.'],['Qual é o objeto da conclusão de Poincaré?',['O disco plano','A superfície S²','A 3-esfera S³'],2,'A dimensão da variedade é três.','A esfera unitária em quatro coordenadas tem dimensão intrínseca três.']],
nota:'Qual é a diferença entre observar um laço e afirmar algo sobre todos os laços?',
refs:[['Clay Mathematics Institute · Poincaré e Perelman','https://www.claymath.org/millennium/poincare-conjecture/']]
},
{
id:'riemann',nome:'Riemann',titulo:'A hipótese de Riemann',area:'Análise complexa',tipo:'Implicação condicional',pergunta:'A simetria dos zeros em torno da reta crítica obriga cada zero a estar sobre ela?',
intro:'Mova um ponto hipotético na faixa crítica. O ponto refletido fica na mesma altura.',ctrl:[['Parte real σ',1,99,30]],mapa:'RH G Z',passos:[
['G','Formule a condição','G · nenhum zero à direita','Considere apenas zeros não triviais de ζ(s), com 0 < Re(s) < 1. Suponha que nenhum deles tenha parte real maior que 1/2. Esse é o passo a justificar para usar a implicação.'],
['Z','Reflita o ponto','σ + it  ↦  (1 − σ) + it','A equação funcional e a conjugação dão simetria dos zeros não triviais em relação à reta Re(s) = 1/2. Se houvesse um à esquerda, haveria outro à direita. Assim, sob a condição G, também não há zeros à esquerda.'],
['RH','Aplique a implicação','G ⇒ Re(s) = 1/2 para todo zero não trivial','A condição G excluiria o lado direito e Z excluiria o esquerdo. Sobraria apenas a reta crítica. Esta é uma aplicação da implicação Z à premissa G, escrita como Z(G).']],
limite:'Os pontos são hipotéticos. O gráfico não calcula ζ(s) nem estabelece G. A simetria sozinha admite pares fora da reta. Os zeros triviais negativos estão fora deste argumento.',
quiz:[['Se um zero não trivial tivesse parte real 0,23, qual seria a parte real do reflexo?',['0,77','−0,23','0,50'],0,'As partes reais somam 1.','1 − 0,23 = 0,77. O par é hipotético.'],['Que premissa falta para concluir RH usando essa simetria?',['A existência da reta crítica','Uma lista finita de zeros sobre a reta','Excluir todos os zeros não triviais à direita'],2,'Um par simétrico pode ficar fora da reta.','Com G, nenhum ponto à esquerda teria um reflexo permitido à direita.']],
nota:'Escreva com suas palavras por que um par simétrico pode ficar fora da reta.',
refs:[['Leitor Lean · confira os 16 marcos','lean.html#RH'],['NIST · DLMF §25.10, zeros da função zeta','https://dlmf.nist.gov/25.10'],['Clay Mathematics Institute · Enunciado de Riemann','https://www.claymath.org/millennium/riemann-hypothesis/']]
}
]
const leitura=[
['Em Q ← A + T, o que se perde se retirarmos A?',['A identidade que liga cada ímpar à borda','O valor de n','A regra de cancelamento T'],0,'Aparece um ímpar na regra de cancelamento por si só?','T cancela diferenças consecutivas. A permite tratar 2k − 1 como uma dessas diferenças.'],
['Em S ← D + R, o que significa o sinal +?',['Somar duas áreas já calculadas','Usar D e R para chegar a S','Trocar S por uma hipótese'],1,'D descreve uma ação e R mede seu resultado.','O sinal reúne apoios. A soma aritmética aparece dentro das fórmulas das etapas.'],
['Em P ← C + M, por que C aparece no roteiro?',['Para assumir o teorema','Para escolher valores inteiros','Para justificar que a região central é um quadrado'],2,'Sem C, por que escrever c²?','C identifica os lados e ângulos. M usa essa informação para calcular a área.'],
['Qual é a operação lógica resumida em F ← R + W?',['Contradição sob a hipótese de solução','Soma dos expoentes','Verificação de todas as triplas'],0,'Compare o que os passos dizem sobre a mesma curva.','R e W atribuem propriedades incompatíveis à curva hipotética. O mapa remete também aos casos clássicos.'],
['Em P ← H + G, qual apoio depende da geometrização?',['P, que enuncia a conclusão','G, que usa um resultado externo','H, que enumera as condições'],1,'Qual etapa vai além de definir o domínio?','G usa um resultado profundo. A ilustração dos laços é uma analogia de dimensão menor.'],
['Em RH ← G + Z, qual seria um erro de leitura?',['Interpretar Z como uma implicação','Identificar G como premissa','Tratar a presença da letra G como prova de G'],2,'O roteiro lista apoios. Que argumento estabelece G?','Uma letra localiza uma condição. A validade da condição precisa de justificativa própria.']
]
casos.forEach((a,i)=>a.quiz.push(leitura[i]))

casos.splice(3,0,{
  "id": "pares",
  "nome": "Soma dos pares",
  "titulo": "A soma dos pares positivos",
  "area": "Aritmética",
  "tipo": "Prova completa",
  "pergunta": "Qual é a soma de 2 até 2n, contando de dois em dois?",
  "intro": "Mude o número de fileiras. Na fileira k há k peças de cada cor. Como juntar as duas escadas em um retângulo?",
  "ctrl": [
    [
      "Fileiras n",
      1,
      12,
      4
    ]
  ],
  "mapa": "E D S",
  "passos": [
    [
      "D",
      "Separe as duas cores",
      "2 + 4 + … + 2n = 2(1 + 2 + … + n)",
      "Cada parcela 2k é k + k. Agrupe as parcelas da mesma cor. As duas escadas têm a mesma quantidade S de peças."
    ],
    [
      "S",
      "Meça uma escada",
      "S = n(n + 1)/2",
      "Inverta a ordem das fileiras de uma das escadas. Junte sua fileira de n + 1 − k peças à fileira k da outra cor. Cada uma das n fileiras terá n + 1 peças. Cada cor ocupa metade desse retângulo."
    ],
    [
      "E",
      "Substitua o valor de S",
      "2S = 2 × n(n + 1)/2 = n(n + 1)",
      "Use D para escrever a soma dos pares como 2S. Insira o valor calculado em S e cancele o fator 2."
    ]
  ],
  "limite": "Para n inteiro positivo, a primeira parcela é 2 e a última é 2n. Começar em 4 retira duas peças da soma, para n ≥ 2.",
  "quiz": [
    [
      "Quanto somam os pares de 4 até 10?",
      [
        "30",
        "28",
        "20"
      ],
      1,
      "A expressão 5 × 6 inclui a primeira parcela, 2.",
      "4 + 6 + 8 + 10 = 30 − 2 = 28."
    ],
    [
      "O que muda quando n passa de 4 para 5?",
      [
        "Entram 5 peças",
        "Entram 8 peças",
        "Entram 10 peças"
      ],
      2,
      "Conte as duas cores da nova fileira.",
      "A diferença 5 × 6 − 4 × 5 vale 10."
    ],
    [
      "Em E ← D + S, por que usar S?",
      [
        "Para calcular o total de uma cor",
        "Para dizer que 2k é par",
        "Para definir o número de fileiras"
      ],
      0,
      "D já separou a soma em duas iguais.",
      "S calcula a metade. Substituí-la em 2S dá n(n + 1)."
    ]
  ],
  "nota": "Explique como juntar as duas cores em um retângulo e o que muda se faltar a primeira fileira.",
  "refs": [
    [
      "Mathlib · dobro da soma em range (n + 1)",
      "https://leanprover-community.github.io/mathlib4_docs/Mathlib/Algebra/BigOperators/Intervals.html#Finset.sum_range_id_mul_two"
    ],
    [
      "Rever a soma de 1 até n",
      "./#triangulares"
    ]
  ]
})
