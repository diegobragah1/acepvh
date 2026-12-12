export const contagem: Record<string,string> = {
rlm_7: `## Comece com o que você consegue desenhar

Contar possibilidades é responder quantos resultados diferentes podem acontecer sem precisar experimentar todos. Antes de usar uma fórmula, descreva um resultado completo. Em uma lanchonete, você escolhe um sanduíche e uma bebida. Um resultado completo seria pão com queijo e suco. Só o pão ainda deixa uma escolha pendente.

Imagine duas opções de recheio, queijo e ovo, e três bebidas, suco, café e água. Escreva os pedidos que começam com queijo. São queijo com suco, queijo com café e queijo com água. Repita a lista trocando queijo por ovo. Apareceram mais três pedidos.

Você acabou de construir uma árvore de escolhas. Da primeira escolha saem dois ramos. Cada ramo se divide em três. Contar as pontas dá 3 + 3 = 6. O sinal × significa multiplicar. Aqui 2 × 3 quer dizer dois grupos com três resultados em cada um. O sinal = indica que os dois lados valem a mesma quantidade.

## Quando somar e quando multiplicar

O princípio fundamental da contagem, abreviado PFC, permite multiplicar as quantidades de escolhas sucessivas quando cada caminho oferece o mesmo número de continuações em cada etapa. Em um uniforme com três camisetas e duas calças, para cada camiseta você pode pegar qualquer calça. São 3 × 2 = 6 conjuntos.

Agora imagine que você vai comprar só uma peça. Há três camisetas ou duas calças. Você pode sair com qualquer uma das cinco peças. Somamos 3 + 2 porque as opções são alternativas sem sobreposição. A palavra “ou” sozinha não garante que os grupos estejam separados. Se alguém aparece em duas listas, conte essa pessoa uma vez.

E se a camiseta branca só puder acompanhar uma das calças? Faça uma linha para cada camiseta. As quantidades passam a ser 1, 2 e 2. Some 1 + 2 + 2 = 5. Dividir em casos resolve o problema quando os ramos têm tamanhos diferentes.

? Uma loja oferece dois modelos de mochila. O primeiro tem três cores e o segundo tem cinco. Quantas mochilas diferentes você pode escolher?
! Oito. Há três possibilidades de um modelo e cinco do outro. Cada mochila pertence a um único modelo. Fazer 2 × 5 daria ao primeiro modelo duas cores que ele não tem.

## Desenhe as vagas e pergunte se pode repetir

Uma senha de três posições usa os algarismos 0, 2 e 4. Se a repetição é permitida, depois de escrever 2 ainda podemos escrever 2 de novo. Preencha mentalmente as três vagas com a quantidade de opções. Fica 3 × 3 × 3 = 27. A escrita 3³ significa três fatores iguais a 3.

Se todos os algarismos devem ser diferentes, o primeiro gasta uma opção. Restam duas para o segundo e uma para o último. Fica 3 × 2 × 1 = 6. Confira listando 024, 042, 204, 240, 402 e 420.

Em uma senha, 024 pode ser aceito. Em um número de três algarismos, escrever 024 produz o número 24, com só dois algarismos. Mantendo a exigência de algarismos diferentes, retire o zero apenas das opções da primeira vaga. Há duas opções iniciais, duas para a segunda vaga incluindo o zero, e uma para a terceira.

? Com 0, 2 e 4, quantos números de três algarismos diferentes podem ser escritos?
! Quatro. Multiplique 2 × 2 × 1. Os resultados são 204, 240, 402 e 420. A resposta seis incluiria as duas senhas iniciadas por zero.

## Permutação e fatorial

Permutar é trocar a ordem. Imagine três pessoas, Ana, Bia e Caio, em fila. Se Ana vai à frente, sobram as ordens Bia e Caio ou Caio e Bia. Se Bia vai à frente, também há duas ordens. O mesmo ocorre com Caio. Contamos 3 × 2 × 1 = 6 filas usando todos.

Escrevemos 3! e lemos “três fatorial”. O ponto de exclamação manda multiplicar os números inteiros de 3 até 1. Assim, 4! = 4 × 3 × 2 × 1 = 24. Por convenção 0! = 1. Pense que, depois de preencher tudo, há uma só maneira de deixar o restante vazio.

? Cinco pessoas vão posar em fila, mas a aniversariante precisa ficar no meio. Quantas fotos com ordens diferentes são possíveis?
! Fixe a aniversariante na terceira posição. Sobram quatro pessoas para quatro vagas. Faça 4 × 3 × 2 × 1 = 24. O cálculo 5! permitiria à aniversariante sair do centro.

## Arranjo ou combinação? Faça o teste da troca

Há quatro candidatos, Ana, Bia, Caio e Davi. Para escolher presidente e vice, a primeira vaga tem quatro opções e a segunda tem três. São doze resultados. Ana presidente com Bia vice e Bia presidente com Ana vice são resultados diferentes. Escolhemos parte do grupo e a ordem importa. Isso se chama arranjo simples.

A escrita A(n,k) representa o número de arranjos de n pessoas distintas em k vagas, sem repetir. Leia n como quantidade disponível e k como quantidade usada. A(4,2) significa começar em 4 e multiplicar dois fatores decrescentes, 4 × 3. A fórmula n! dividido por (n − k)! faz exatamente isso. O sinal − significa tirar. Em 4! dividido por 2!, os fatores 2 × 1 de cima e de baixo se cancelam.

Agora a missão é escolher dois colegas para uma comissão sem cargos. Ana com Bia forma o mesmo grupo que Bia com Ana. Cada dupla aparece duas vezes nas doze escolhas anteriores. Dividir por 2 resulta em seis duplas. Essa escolha sem ordem é uma combinação.

Escrevemos C(4,2) = 12 ÷ 2 = 6. O sinal ÷ indica divisão. Para três integrantes, cada trio aparece 3! vezes, pois há seis ordens entre eles. Por isso C(n,k) é o arranjo dividido por k!. Para escolher três entre cinco, calcule 5 × 4 × 3 = 60 e divida por 3 × 2 × 1 = 6. Restam dez trios.

? Entre seis colegas, quantos pares de trabalho sem cargos existem? E quantas escolhas de titular e suplente?
! Há 6 × 5 = 30 escolhas com funções distintas. Para pares sem cargos, cada dupla foi listada nas duas ordens. Faça 30 ÷ 2 = 15. Repare que a mesma quantidade de pessoas produz respostas diferentes dependendo da tarefa.

## Letras iguais, rodas e blocos

Um anagrama é uma reorganização das letras. Em CASA, imagine pintar um A de azul e outro de verde. Haveria 4! = 24 ordens com cores. Ao apagar as cores, trocar os dois As deixa a mesma palavra. Divida por 2! e obtenha doze. Se houver outro conjunto de letras repetidas, divida também pelo fatorial desse grupo.

Em uma mesa redonda sem lugares marcados, se todos andarem uma cadeira no mesmo sentido, cada um mantém os vizinhos. Para contar sem repetir rotações, fixe uma pessoa como referência. Com quatro pessoas, ordene as outras três. São 3! = 6 rodas. Contamos a ordem em sentido horário. Inverter a roda troca quem fica à direita de cada um e conta como outra disposição. Se as cadeiras forem numeradas e importar quem senta em cada número, conte as quatro posições normalmente.

? Em uma fila de quatro pessoas, Ana e Bia devem ficar lado a lado, em qualquer ordem. Quantas ordens existem?
! Amarre mentalmente Ana e Bia em um bloco. Bloco, Caio e Davi são três unidades, com 3! = 6 ordens. Dentro do bloco cabem Ana antes de Bia ou Bia antes de Ana. Multiplique 6 × 2 = 12.

## Q12 — Monte o horário sem perder nenhuma regra

Desenhe seis espaços numerados e uma barra entre 3 e 4 para marcar o recreio. Chame Matemática de M, Português de P, Arte de A e as outras duas matérias de X e Y. As duas aulas M devem ficar juntas, sem o recreio entre elas. P precisa estar antes do recreio. A não pode começar o dia.

Primeiro coloque MM. As posições possíveis são 1 e 2, 2 e 3, 4 e 5, ou 5 e 6. A dupla 3 e 4 atravessaria o recreio. Trocar M com M mantém o horário idêntico.

No primeiro caso fica M M P | três vagas. P só pode ocupar a terceira. A, X e Y podem ocupar as três vagas restantes em 3 × 2 × 1 = 6 ordens. No segundo fica P M M | três vagas. São outras seis.

No terceiro caso ficam três vagas | M M e uma vaga. Se P abre o dia, as três matérias restantes podem se distribuir em seis ordens. Se P ocupa a segunda vaga, só X ou Y podem abrir o dia. Depois de escolher quem abre, sobram duas matérias para duas vagas, em duas ordens. São 2 × 2 = 4. Se P ocupa a terceira, o raciocínio se repete. Total de 6 + 4 + 4 = 14.

No quarto caso, MM fecha o dia. Continua havendo três vagas antes e uma depois do recreio. Todas as restrições restantes são iguais, então há mais catorze. Cada horário aparece em um só caso. Some 6 + 6 + 14 + 14 = 40. Gabarito preliminar E.

? Se Arte também pudesse ser a primeira, mantendo as outras regras, quantos horários haveria?
! Nos dois primeiros casos continuam seis em cada. Nos dois últimos, Português tem três posições e cada uma libera seis ordens. Some 6 + 6 + 18 + 18 = 48. A diferença de oito horários mostra o efeito da proibição de Arte no início.`,
rlm_8: `## O que significa ter uma chance em quatro?

Ponha quatro papéis iguais em uma caixa. Escreva os números 1, 2, 3 e 4, um por papel. Misture e retire um sem olhar. O conjunto dos resultados possíveis chama-se espaço amostral. Finito quer dizer que conseguimos contar todos os resultados. Aqui são quatro.

Evento é aquilo que queremos verificar. Se a pergunta pede um número maior que 3, só o papel 4 serve. Dizemos que há um caso favorável em quatro possíveis. Quando todos têm a mesma chance, a probabilidade é o número de casos favoráveis dividido pelo número de casos possíveis.

Escreva 1/4. A barra significa divisão. O número de cima, numerador, conta os casos que servem. O de baixo, denominador, conta todos os casos considerados. Dividir 1 por 4 resulta em 0,25. Para escrever em porcentagem, multiplique por 100. Obtemos 25%, que se lê vinte e cinco por cento.

A escrita P(A) significa probabilidade de acontecer o evento A. Zero representa impossibilidade e 1 representa certeza. Se uma roleta tem três regiões de tamanhos diferentes, contar regiões como se fossem iguais pode enganar. Numa roleta justa, uma região que ocupa metade do círculo tem metade da chance mesmo que a outra metade esteja partida em dez regiões.

? Em um dado comum equilibrado, qual é a chance de sair um número par?
! Liste as seis faces. Servem 2, 4 e 6. A chance é 3/6. Divida os dois números por 3 e obtenha 1/2, ou 50%. Há três resultados favoráveis, mas a chance é uma fração do total.

## E, ou e pelo menos um

Imagine um dado. A significa sair par, com resultados 2, 4 e 6. B significa sair maior que 3, com 4, 5 e 6. A expressão A ∩ B é a interseção, a parte comum. Precisamos de um número par e maior que 3. Servem 4 e 6.

A expressão A ∪ B é a união. Queremos um número par ou maior que 3, aceitando também quem satisfaz os dois pedidos. Junte as listas e risque duplicatas. Restam 2, 4, 5 e 6. Contamos três mais três menos os dois repetidos, chegando a quatro. A chance é 4/6.

Dois eventos incompatíveis não podem acontecer juntos, como sair 1 e sair 2 em um único lançamento. Nesse caso os grupos estão separados. Eventos independentes têm outra propriedade. Saber que um ocorreu não altera a chance do outro, como em dois lançamentos independentes de moeda. Se sair 1 elimina a chance de sair 2 na mesma jogada, houve alteração.

? Duas moedas equilibradas são lançadas independentemente. Qual a chance de pelo menos uma cara?
! Há quatro pares igualmente possíveis. Cara e cara, cara e coroa, coroa e cara, coroa e coroa. Só o último falha. Retire 1/4 da certeza, que vale 4/4. Restam 3/4. Esse atalho usa o complementar, o conjunto dos resultados que deixam de atender ao pedido.

## Duas retiradas sem reposição

Uma sacola tem três fichas azuis e duas verdes. Sorteie uma ficha de cada vez, com chances iguais para cada ficha que ainda estiver na sacola. Sem reposição significa que a primeira ficha fica fora. Para obter duas azuis, a primeira deve ser azul, com chance 3/5. Depois sobram duas azuis entre quatro fichas, com chance 2/4.

Por que multiplicar? Imagine que cada ficha tem um número próprio, mesmo quando as cores coincidem. Dos cinco caminhos para começar, três servem. De cada caminho aceito, dois dos quatro finais servem. Logo são 3 × 2 finais favoráveis entre 5 × 4 possíveis. Multiplique os números de cima entre si e os de baixo entre si. Obtemos 6/20, equivalente a 3/10.

? Na mesma sacola, qual a chance de obter uma ficha de cada cor, em qualquer ordem?
! Azul seguida de verde dá 3/5 × 2/4 = 6/20. Verde seguida de azul dá 2/5 × 3/4 = 6/20. Os dois caminhos são distintos. Some os numeradores sobre a mesma base e obtenha 12/20 = 3/5. Usar só o primeiro caminho perderia metade dos acertos.

## Q13 — O que muda quando a banca diz “sabendo que”?

A escrita P(A | B) se lê “probabilidade de A, sabendo que B ocorreu”. A barra vertical separa o pedido, à esquerda, da informação já conhecida, à direita. Comece pela direita e só depois conte os acertos dentro do grupo que sobrou. A condição precisa ter chance maior que zero.

Imagine uma lista de comissões de três pessoas formadas entre quatro homens e seis mulheres. Todas as comissões são igualmente prováveis. Você recebe uma informação antes da pergunta. A comissão escolhida contém pelo menos um homem. Risque qualquer comissão só de mulheres. Agora a pergunta sobre exatamente dois homens vale apenas para as linhas que sobraram.

Para construir a lista inicial, escolha uma primeira pessoa entre dez, a segunda entre nove e a terceira entre oito. Multiplicando 10 × 9 × 8 chegamos a 720. Mas a comissão de Ana, Bia e Caio continua igual se Caio for escolhido primeiro. Cada trio aparece em 3 × 2 × 1 = 6 ordens. Divida 720 por 6. São 120 comissões. Escrevemos C(10,3), uma combinação de dez pessoas tomadas três a três.

Quantas linhas serão riscadas? Só mulheres significa usar as seis disponíveis. Faça 6 × 5 × 4 = 120 escolhas ordenadas. Divida por 6 para apagar a ordem. Saem vinte linhas. O denominador passa a ser 120 − 20 = 100.

Para exatamente dois homens, escolha uma dupla entre quatro. Há 4 × 3 = 12 escolhas ordenadas. Como cada dupla aparece duas vezes, ficam seis duplas. Para cada uma há seis opções de mulher. Assim 6 × 6 = 36 comissões atendem ao pedido.

A resposta é 36/100. Dividindo os dois números por 4 obtemos 9/25, letra A do gabarito preliminar. Usar 36/120 ignoraria o aviso que eliminou vinte comissões.

? Entre quarenta servidores, vinte e cinco trabalham em campo e quinze desses têm uma qualificação. Sabendo que a pessoa sorteada trabalha em campo, qual a chance de ter a qualificação?
! Restrinja a lista aos vinte e cinco de campo. Desses, quinze servem. A divisão é 15/25 = 3/5. Usar quarenta recolocaria na lista quem a pista já excluiu.

## Garantia e princípio das gavetas

Ao ler “garantir”, pense no pior caso. Se cada uma de três gavetas recebe no máximo uma meia, conseguimos guardar três sem repetir gaveta. Uma quarta meia obriga alguma gaveta a ter duas. O truque é descobrir quanto tempo conseguimos evitar o objetivo e acrescentar uma unidade.

? Há oito fichas A, doze B e quinze C. Quantas retiradas sem reposição garantem dez de alguma letra?
! Para evitar dez, retire todas as oito A, nove B e nove C. São 26 retiradas ainda sem sucesso. A seguinte será B ou C e completará dez. Resposta 27. Contar nove A seria impossível, pois o estoque acaba em oito.

## Q18 — Quando duas sequências se encontram

Uma sequência é uma lista em ordem. Em PORTOVELHO, as posições de 1 até 10 são P, O, R, T, O, V, E, L, H, O. Depois volta o P. A segunda lista repete 1, 2, 3, 4, 5, 6. Queremos O junto com 6 nas primeiras 2.026 posições.

O primeiro bloco termina em 10, 20, 30 e assim por diante. O segundo termina em 6, 12, 18, 24 e 30. O primeiro fim comum é 30. Chamamos isso de mínimo múltiplo comum, ou MMC. Depois de trinta posições, os dois padrões recomeçam juntos.

Examine só as posições do número 6. Na posição 6 temos V. Em 12, tire dez e consulte a segunda letra, O. Em 18, tire dez e ache a oitava, L. Em 24, tire vinte e ache a quarta, T. Em 30 chegamos ao fim da terceira palavra, O. Resto zero indica a última letra.

Cada bloco de trinta produz dois acertos, nas posições 12 e 30. Multiplique 67 por 30 para obter 2.010. Sobram dezesseis posições até 2.026. Os blocos completos dão 67 × 2 = 134 acertos. O trecho final inclui a posição 12, mas termina antes de 30. Some um. São 135, letra A.

? Se a lista terminasse na posição 41, quantos acertos haveria?
! Um bloco de trinta dá dois acertos. Restam onze posições, insuficientes para o próximo acerto em doze. O total continua dois.

## Calendário, filas e intervalos

Uma semana tem sete dias. Se hoje é segunda, daqui a dez dias será quinta. Retire sete dias completos e avance terça, quarta e quinta. Se hoje conta como primeiro dia de um evento de dez dias, avance só nove. Fevereiro tem 28 dias em ano comum e 29 em ano bissexto. No calendário gregoriano, um ano divisível por quatro é bissexto, exceto quando é divisível por 100 e não é divisível por 400. Assim 2000 foi e 2100 não será.

? Ana é a quarta da frente e a sexta de trás. Quantas pessoas há na fila?
! Há três antes dela, a própria Ana e cinco depois. Some 3 + 1 + 5 = 9. Somar quatro e seis contaria Ana duas vezes.

? Em uma rua reta de 100 metros há marcas de vinte em vinte metros, incluindo as pontas. Quantas marcas?
! São cinco intervalos e seis marcas, em 0, 20, 40, 60, 80 e 100. Em pista fechada, o ponto 100 seria o próprio início, deixando cinco marcas distintas.

## Sequências com mudanças

Antes de continuar 2, 5, 10, 17, compare vizinhos. As diferenças são 3, 5 e 7. Se a regra é somar ímpares consecutivos, vem 9 e chegamos a 26. Confira a regra em todas as passagens.

? Um objeto parte do marco zero ao amanhecer. Sobe quatro metros de dia e recua um à noite. Quando chega a dez metros pela primeira vez?
! Termina a primeira noite em três e a segunda em seis. Durante o terceiro dia chega a dez. Pare nesse instante. Descontar a terceira noite atrasaria artificialmente a chegada.`
}
