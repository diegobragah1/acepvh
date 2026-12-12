// Cada sequência traz a base, uma demonstração, o método e dois treinos com devolutiva.
export const aulas: Record<string, string[]> = {
  rlm_1: [
    'Números, grupos e repetições',
    'Os naturais (ℕ) contam objetos. Os inteiros (ℤ) incluem os negativos. Os racionais (ℚ) admitem fração de inteiros com divisor diferente de zero. Os reais (ℝ) incluem também números como √2. As barras em |−5| pedem a distância até zero, que vale 5. Em 3², multiplique 3 por 3. A raiz √9 pergunta qual número não negativo ao quadrado dá 9.',
    'Dois ônibus saem juntos. Um volta a cada 6 minutos e outro a cada 8. Liste as voltas do primeiro (6, 12, 18, 24) e do segundo (8, 16, 24). O primeiro reencontro ocorre em 24 minutos. Esse é o mínimo múltiplo comum, ou MMC.',
    'Pergunte se busca uma repetição ou uma divisão em grupos iguais. Para 12 e 18, decomponha em fatores primos. 12 = 2 × 2 × 3 e 18 = 2 × 3 × 3. Para o máximo divisor comum (MDC), pegue só o que aparece nos dois, 2 × 3 = 6. Para o MMC, reúna as maiores quantidades de cada fator, 2 × 2 × 3 × 3 = 36.',
    'Quanto vale |−4| + 2²?', '8', '0', 'A distância até zero vale 4 e o quadrado vale 4. O zero surgiria ao conservar o sinal negativo dentro das barras.',
    'Com 12 maçãs e 18 peras, quantos kits idênticos, no máximo, usam todas as frutas?', '6 kits', '36 kits', 'Cada kit recebe 2 maçãs e 3 peras. O número de kits precisa dividir as duas quantidades. 36 é o MMC e supera até o total de frutas.'
  ],
  rlm_2: [
    'Como calcular por unidade e ajustar a quantidade',
    'Uma razão é uma divisão para comparar quantidades. 12 tarefas em 3 horas dão 12 ÷ 3 = 4 tarefas por hora. Proporção é igualdade de razões. Com ritmo constante, dobrar o tempo dobra a produção (relação direta). Para o mesmo serviço, dobrar a equipe reduz o tempo à metade (inversa). O símbolo % significa por cem.',
    'Três pessoas embalam 120 caixas em 4 horas. São 3 × 4 = 12 horas de trabalho individual. Cada pessoa embala 120 ÷ 12 = 10 por hora. Cinco pessoas em 2 horas embalam 5 × 2 × 10 = 100 caixas.',
    'Escreva a unidade pedida. Ache a produção de uma pessoa em uma hora. Multiplique pelas pessoas e horas disponíveis. Se o tempo por peça cair 20%, sobram 80% ou 0,8 do tempo inicial. Divida o ritmo antigo por 0,8 para achar o novo.',
    'Uma mochila de R$ 80 tem 25% de desconto. Qual é o preço final?', 'R$ 60', 'R$ 20', '25% é um quarto. 80 ÷ 4 = 20 é o desconto. Subtraia 20 de 80 para pagar 60.',
    'Quatro pessoas levam 9 horas. Seis, no mesmo ritmo, fazem o mesmo serviço em quanto tempo?', '6 horas', '13,5 horas', 'O serviço exige 4 × 9 = 36 horas individuais. Divida por 6. Multiplicar 9 por 6/4 daria 13,5 e aumentaria o prazo ao aumentar a equipe.'
  ],
  rlm_3: [
    'Medidas sem misturar unidades',
    'A unidade diz o tamanho do pedaço usado para medir. Um quilômetro (km) tem 1.000 metros (m). Um quilograma (kg) tem 1.000 gramas (g). Um litro (L) tem 1.000 mililitros (mL). Para o relógio, 1 hora (h) tem 60 minutos (min) e cada minuto tem 60 segundos.',
    'Uma garrafa de 1,5 L contém 1.500 mL. Para encher copos de 250 mL, divida 1.500 por 250. Cabem 6 copos. Confira multiplicando 6 por 250.',
    'Circule a unidade da resposta. Antes de somar ou dividir, converta tudo para a mesma unidade. De uma unidade maior para uma menor, multiplique pela quantidade de partes. Na volta, divida. Para horas decimais, multiplique só a parte fracionária por 60.',
    'Quanto vale 1,25 h?', '1 h e 15 min', '1 h e 25 min', '0,25 é um quarto de hora. Um quarto de 60 dá 15. Ler os dígitos depois da vírgula como minutos usaria uma hora de 100 minutos.',
    'Quantos pacotes completos de 300 g cabem em 2 kg?', '6', '7', '2.000 ÷ 300 dá 6 com sobra de 200 g. Para 7 pacotes seriam necessários 2.100 g. A palavra completos impede arredondar para cima.'
  ],
  rlm_4: [
    'Descobrir o valor desconhecido',
    'A letra x representa o valor procurado. O sinal = afirma que os dois lados valem o mesmo. Em 3x, leia três vezes x. Uma equação funciona como balança. Faça a mesma operação nos dois lados. Se duas condições precisam valer juntas, temos um sistema.',
    'Uma corrida custa R$ 5 fixos mais R$ 2 por quilômetro. Para x quilômetros, o preço é 5 + 2x. Se paguei 17, retiro os 5 fixos dos dois lados e obtenho 2x = 12. Divido por 2 e encontro 6 km. Confira com 5 + 2 × 6 = 17.',
    'Nomeie a incógnita e escreva uma igualdade por condição. Se x + y = 10 e x = y + 2, substitua x por y + 2. Assim 2y + 2 = 10, y = 4 e x = 6. Para médias, recupere o total multiplicando a média pela quantidade. Com pesos, conte cada nota tantas vezes quanto seu peso.',
    'Três cafés iguais e R$ 2 de entrega custam R$ 14. Quanto custa cada café?', 'R$ 4', 'R$ 6', 'Retire a entrega uma vez e divida os 12 reais pelos 3 cafés. Se custassem 6 cada, a conta chegaria a 20.',
    'Qual é a média das notas 6 com peso 1 e 9 com peso 2?', '8', '7,5', 'Escreva 6, 9 e 9. A soma é 24 e há 3 parcelas. A média 7,5 daria o mesmo peso às duas notas.'
  ],
  rlm_5: [
    'Traduzir frases e testar promessas',
    'Proposição é uma frase que pode ser verdadeira (V) ou falsa (F). Dê uma letra a cada frase. ¬P inverte P. P ∧ Q exige as duas verdadeiras. P ∨ Q aceita uma ou ambas. P → Q significa “se P, então Q”. P ↔ Q pede valores iguais. Parênteses agrupam. O sinal ≡ indica resultado igual em todos os casos.',
    'P é “paguei” e Q é “recebi o produto”. A promessa “se paguei, recebi” falha apenas quando paguei e não recebi. Se não paguei, a promessa não diz o que acontece. Para os pares VV, VF, FV e FF, a seta dá V, F, V e V.',
    'Com duas letras, liste os quatro pares. Resolva cada grupo e compare as colunas. P → Q só falha quando P é V e Q é F. “Não P ou Q” também só falha aí. Logo P → Q ≡ ¬P ∨ Q. Para negar a promessa, descreva a falha, P ∧ ¬Q. Para negar “todos”, basta mostrar um caso contrário.',
    'Se P é falso e Q é verdadeiro, quanto vale P ∨ Q?', 'Verdadeiro', 'Falso', 'Q já satisfaz o OU. A falta de P impediria o E, que exige ambos.',
    'Qual é a negação de “Todos os envelopes estão fechados”?', 'Existe ao menos um envelope que não está fechado.', 'Nenhum envelope está fechado.', 'Basta encontrar um aberto para derrubar “todos”. Exigir que nenhum esteja fechado vai além. Com nove fechados e um aberto, a primeira resposta é verdadeira e a segunda é falsa.'
  ],
  rlm_6: [
    'Descobrir o que é obrigatório e contar grupos',
    'Premissas são as pistas aceitas. Uma conclusão é necessária se vale em todo cenário compatível. Um conjunto é um grupo. Em A = {1, 2}, as chaves delimitam o grupo. 1 ∈ A diz que 1 é membro. {1} ⊆ A diz que tudo dentro de {1} está em A. ∅ é o grupo vazio. A ∪ B reúne os grupos, A ∩ B pega a parte comum e A − B conserva só o que está em A e fora de B.',
    'Na turma, 12 usam ônibus, 9 usam bicicleta e 4 usam ambos. Desenhe círculos cruzados. No centro escreva 4. Só ônibus dá 12 − 4 = 8. Só bicicleta dá 9 − 4 = 5. Conte 8 + 4 + 5 = 17 estudantes.',
    'Em uma questão de pistas, faça uma linha por suspeito e uma coluna por fala. Suponha um culpado de cada vez. Marque verdadeiro ou falso e elimine as linhas com o número errado de mentiras. Em sequências, procure o menor bloco que se repete e use o resto da divisão para localizar a posição.',
    'Se A = {1, 2}, qual afirmação é verdadeira?', '1 ∈ A', '{1} ∈ A', 'A lista contém o número 1. Para conter o próprio grupo {1}, ele teria de aparecer com suas chaves dentro de A.',
    'Toda entrega gera recibo. Houve recibo. É certo que houve entrega?', 'Não, pode haver outra causa para o recibo.', 'Sim, o recibo garante a entrega.', 'A pista só garante o caminho da entrega ao recibo. Imagine que um adiantamento também gere recibo. A pista continua válida e a conclusão inversa falha.'
  ],
  rlm_7: [
    'Quando somar, multiplicar ou dividir as escolhas',
    'Em etapas sucessivas, multiplique as possibilidades de cada etapa quando cada escolha tem o mesmo número de continuações. Some casos que não se sobrepõem. O símbolo ! indica fatorial. 4! = 4 × 3 × 2 × 1 = 24. Permutar é ordenar todos. Arranjar é escolher com ordem. Combinar é escolher sem ordem.',
    'Com 3 camisas e 2 calças, cada camisa forma 2 pares. São 2 + 2 + 2 = 6, ou 3 × 2. Já para escolher 2 de 3 amigos, Ana com Beto é a mesma dupla que Beto com Ana. Divida 3 × 2 por 2 e obtenha 3 duplas.',
    'Desenhe uma vaga por escolha. Preencha primeiro a mais restrita. Pergunte se pode repetir e se trocar as pessoas muda o resultado. Se a ordem não importar, divida pelas ordens repetidas. Em grupos de três, cada grupo aparece 3! = 6 vezes. Se dois precisam ficar juntos, trate-os como bloco e conte as ordens internas permitidas.',
    'Com 4 atletas, quantos pódios de ouro e prata sem empate existem?', '12', '6', 'São 4 opções de ouro e depois 3 de prata. Trocar os atletas troca as medalhas. Dividir por dois contaria apenas duplas.',
    'Entre 5 colegas, quantas comissões de 3 sem cargos existem?', '10', '60', '5 × 4 × 3 = 60 listas ordenadas. Cada trio aparece em 6 ordens. Divida 60 por 6 para contar cada comissão uma vez.'
  ],
  rlm_8: [
    'Probabilidade e restrições',
    'O espaço amostral reúne os resultados possíveis. Um evento é o grupo que atende ao pedido. Se os resultados têm chances iguais, divida os casos favoráveis pelo total. A barra em 2/5 indica divisão. Em P(A | B), a barra vertical indica que já sabemos que B aconteceu.',
    'Num dado comum equilibrado, saiu número par. Restam 2, 4 e 6. Para ser maior que 3, servem 4 e 6. A chance é 2/3. Contar as seis faces ignoraria a pista recebida.',
    'Sublinhe “sabendo que” e corte os resultados incompatíveis. Entre os que restaram, conte os que atendem à pergunta. Para “pelo menos um”, às vezes é mais fácil retirar os casos em que não há nenhum. Sem reposição, atualize as quantidades após cada retirada.',
    'Uma urna tem 3 bolas azuis e 2 verdes. Qual a chance de tirar uma verde ao acaso?', '2/5', '2/3', 'Duas bolas servem entre cinco. A fração 2/3 compara verdes com azuis, deixando as verdes fora do total.',
    'Na mesma urna, duas retiradas ao acaso sem devolver a primeira. Qual a chance de duas verdes?', '1/10', '4/25', 'Na primeira são 2/5. Depois de uma verde, resta 1 entre 4. Multiplique 2/5 por 1/4 e simplifique 2/20. A conta 4/25 supõe que a bola voltou.'
  ],
  por_1: [
    'O que o texto realmente permite afirmar',
    'Compreender é localizar o que foi dito. Inferir é juntar pistas e chegar a uma conclusão sustentada pelo texto. Uma hipótese possível pode continuar sem prova.',
    'O aviso diz “A biblioteca reabre na segunda”. O verbo reabre indica um fechamento anterior. Não há pista sobre reforma ou falta de funcionários.',
    'Leia o comando. Circule “incorreta” ou “exceto”. Procure a passagem que sustenta cada resposta e teste se palavras como todos ou sempre ampliam a informação.',
    '“Alguns atrasaram.” É possível afirmar que todos atrasaram?', 'Não há informação suficiente.', 'Sim, todos atrasaram.', 'Alguns garante a existência de atrasos. Para afirmar todos, seria preciso saber a situação do grupo inteiro.',
    '“O parque voltou a receber visitantes.” O que se pode concluir?', 'Já recebeu visitantes antes.', 'Foi fechado para reforma.', 'Voltou a indica repetição de uma ação anterior. Reforma seria uma possível causa, mas a frase não informa o motivo.'
  ],
  por_2: [
    'Para que serve o texto e como ele se organiza',
    'Gênero é a forma social do texto, como bilhete, receita ou notícia. Tipo é a maneira de organizar a linguagem, como contar acontecimentos, descrever, explicar, defender uma ideia ou dar instruções.',
    'Na receita de bolo, “misture a farinha e asse por 30 minutos” orienta uma ação. Receita é o gênero. A sequência de instruções é injuntiva.',
    'Identifique quem escreve, para quem e com qual finalidade. Depois veja o que predomina no trecho. Eventos em sequência sugerem narração. Características sugerem descrição.',
    '“Feche a porta ao sair.” Que ação o texto realiza?', 'Dá uma instrução.', 'Narra um acontecimento.', 'Feche orienta o leitor. Uma narração relataria algo como “ela fechou a porta e saiu”.',
    'Uma notícia contém “A praça era ampla, arborizada e silenciosa”. Qual é o tipo desse trecho?', 'Descritivo', 'Notícia', 'Os adjetivos apresentam características da praça. Notícia identifica o gênero do texto inteiro.'
  ],
  por_3: [
    'Sentido das palavras no contexto',
    'Sinônimos têm sentido próximo em determinado uso. Antônimos apresentam oposição. A mesma palavra pode ter vários sentidos relacionados, fenômeno chamado polissemia.',
    'Em “a fila anda devagar”, anda significa avança. Em “ela anda preocupada”, significa tem estado. Testar a troca mostra como o contexto muda a escolha.',
    'Leia a frase anterior. Substitua a palavra pela alternativa e releia. Confira se a intensidade, a direção e a opinião do autor permanecem.',
    '“O preço caiu.” Qual verbo preserva o sentido?', 'Diminuiu', 'Despencou necessariamente até zero', 'Cair aqui é diminuir. A frase não informa a intensidade nem o preço final.',
    'Na frase “a medida atenuou o problema”, qual troca é fiel?', 'Amenizou', 'Eliminou', 'Atenuar diminui a intensidade. Eliminar afirma que o problema acabou, uma conclusão mais forte.'
  ],
  por_4: [
    'Quando a construção da frase produz um efeito',
    'Uma figura de sintaxe altera a organização habitual da frase. Elipse deixa implícito um termo recuperável. Zeugma é a omissão de algo já mencionado. Inversão muda a ordem usual.',
    '“Eu pedi água e ela, café.” Reponha o verbo mentalmente. Ela pediu café. A vírgula assinala a omissão do verbo que já apareceu, um zeugma.',
    'Reescreva na ordem de quem faz, ação e complemento. Reponha palavras omitidas. Se a frase já estava completa e só mudou de ordem, investigue inversão.',
    'Em “Na sala, apenas silêncio”, qual verbo pode ser recuperado?', 'Havia', 'Corriam', 'Havia silêncio expressa existência. Corriam não combina com o sentido nem com a estrutura do trecho.',
    '“Rui escolheu azul e Lia, verde.” Qual é o nome mais específico do recurso?', 'Zeugma', 'Inversão', 'O verbo escolheu já apareceu e foi omitido na segunda parte. Mudar a ordem não recupera sozinho o verbo ausente.'
  ],
  por_5: [
    'Como reconhecer imagens e exageros',
    'Uma metáfora aproxima duas ideias sem comparação explícita. A comparação pode usar como. Hipérbole exagera para enfatizar. Personificação atribui ação humana a algo não humano.',
    '“Meu irmão é uma fera no xadrez.” Ele continua humano. A imagem da fera sugere habilidade ou força. É metáfora. Em “esperei mil anos na fila”, a duração exagerada revela hipérbole.',
    'Imagine a leitura literal. Pergunte se o efeito vem da semelhança, de uma medida exagerada ou de uma ação humana atribuída a algo.',
    '“Ela corre como o vento.” Qual recurso aparece?', 'Comparação', 'Personificação', 'Como aproxima duas velocidades. Nenhuma ação humana é atribuída ao vento.',
    '“A lua sorriu à janela.” Qual é a pista decisiva?', 'A lua recebe uma ação humana.', 'A distância até a lua foi exagerada.', 'Sorrir atribui expressão humana à lua. O texto não mede distância, por isso o exagero quantitativo não explica o efeito.'
  ],
  por_6: [
    'As pontes entre ideias',
    'Conectivos mostram a relação entre partes do texto. Porque pode apresentar causa, portanto apresenta conclusão, mas marca contraste. Uma expressão referencial aponta para outra informação.',
    '“O ônibus atrasou, por isso perdi a aula.” O atraso explica a perda. Posso inverter as partes e dizer “perdi a aula porque o ônibus atrasou”.',
    'Separe as duas ideias. Pergunte qual explica a outra. Ao trocar o conectivo, confira se a ordem precisa mudar. Para pronomes, teste o nome retomado no lugar deles.',
    '“Estudei, mas errei.” Que relação aparece?', 'Contraste', 'Causa', 'Mas quebra a expectativa de acertar. O texto não afirma que estudar causou o erro.',
    '“Embora chovesse, saí.” Qual reescrita preserva a relação?', 'Chovia, mas saí.', 'Saí porque chovia.', 'Embora apresenta um obstáculo que não impediu a saída. Mas conserva a quebra de expectativa. Porque faria da chuva o motivo.'
  ],
  por_7: [
    'Ligação das frases e sentido do conjunto',
    'Coesão é o modo como palavras e frases se ligam. Coerência é a compatibilidade das ideias no contexto. Uma retomada de algo já dito é chamada anáfora.',
    '“A loja fechou. Ela reabre amanhã.” Ela retoma a loja e evita repetir o nome. “A loja fechou para sempre e reabre amanhã” cria uma contradição na leitura comum.',
    'Troque cada pronome pelo possível referente. Depois confira se os fatos podem coexistir no tempo indicado. Se duas leituras forem possíveis, há ambiguidade.',
    '“Ganhei um livro. Li-o ontem.” O que o pronome o retoma?', 'Um livro', 'Ontem', 'Pergunte o que li. O livro completa o verbo. Ontem informa quando aconteceu a leitura.',
    '“Ana disse a Lia que sua bicicleta sumiu.” De quem é a bicicleta?', 'O trecho admite duas donas possíveis.', 'Certamente de Lia.', 'Sua pode se referir à bicicleta de Ana ou à de Lia. A proximidade de Lia não resolve a dúvida. Use “a bicicleta de Lia” para esclarecer.'
  ],
  por_8: [
    'O papel de cada palavra',
    'O substantivo nomeia. O adjetivo caracteriza um nome. O verbo pode indicar ação ou estado. O advérbio modifica um verbo, adjetivo ou outro advérbio. Na formação de palavras, o prefixo vem antes da base e o sufixo vem depois.',
    '“O jovem chegou.” Jovem nomeia a pessoa. Em “o vizinho jovem chegou”, jovem caracteriza vizinho. Em “infeliz”, o prefixo in- altera o sentido de feliz.',
    'Leia a frase inteira. Descubra qual palavra está sendo modificada. Teste a mudança para o plural e observe o que acompanha o nome. Separe a palavra-base das partes acrescentadas.',
    'Em “casa bonita”, qual termo caracteriza o nome?', 'Bonita', 'Casa', 'Casa nomeia o objeto. Bonita atribui uma qualidade ao objeto.',
    'Em “as crianças falam baixo”, como funciona baixo?', 'Advérbio de modo', 'Adjetivo ligado a crianças', 'Baixo responde como falam e permanece invariável. Um adjetivo ligado ao nome seria flexionado, como em crianças baixas.'
  ],
  por_9: [
    'Quem faz, quem recebe e quando acontece',
    'Na voz ativa, o sujeito pratica a ação. Na passiva, ele a recebe. A passiva analítica usa o verbo ser e um particípio, forma como escrito ou entregue. O tempo indica quando. O modo pode indicar certeza, hipótese ou ordem.',
    '“A equipe entregou as cartas.” As cartas receberam a ação. Passe-as para o início e mantenha o passado. “As cartas foram entregues pela equipe.” O plural de foram e entregues acompanha cartas.',
    'Ache o verbo e pergunte quem realizou e o que recebeu a ação. Para mudar a voz, conserve o tempo e confira número e gênero. Para hipóteses, compare “se puder, irei” com “se pudesse, iria”.',
    'Quem recebe a ação em “O porteiro abriu a porta”?', 'A porta', 'O porteiro', 'O porteiro realiza a abertura. A porta é o objeto aberto.',
    'Passe “A escola publicará as notas” para a passiva.', 'As notas serão publicadas pela escola.', 'As notas foram publicadas pela escola.', 'Publicará indica futuro. Serão conserva esse tempo. Foram desloca a publicação para o passado.'
  ],
  por_10: [
    'O que deve mudar para o plural',
    'Concordância verbal liga o verbo ao sujeito. Concordância nominal liga palavras como artigos e adjetivos ao nome. Núcleo é a palavra central de um grupo.',
    '“A caixa de lápis caiu.” Quem caiu foi a caixa. O nome lápis está perto do verbo, mas apenas detalha a caixa. Se disser “as caixas de lápis”, use caíram.',
    'Encontre o verbo. Pergunte quem ou o que praticou a ação. Retire os detalhes entre o núcleo e o verbo. Atenção ao verbo haver no sentido de existir, que fica no singular.',
    'Complete “As portas estavam ___”.', 'Abertas', 'Aberta', 'Portas é feminino plural. Abertas acompanha as duas marcas. Aberta serviria para uma porta.',
    'Qual frase segue a norma-padrão?', 'Havia três vagas.', 'Haviam três vagas.', 'Haver com sentido de existir é impessoal e fica no singular. Se usar existir, o verbo concorda com vagas e teremos “existiam três vagas”.'
  ],
  por_11: [
    'Qual ligação o verbo ou nome exige',
    'Regência é a relação entre uma palavra e seu complemento. Uma preposição é uma ligação como de, em ou a. A escolha depende da palavra e do sentido usado.',
    'Quem gosta, gosta de algo. “Gosto de música.” Quem tem medo, tem medo de algo. “Medo de altura.” O primeiro pedido vem do verbo e o segundo vem do nome.',
    'Reponha a frase na ordem simples. Faça a pergunta com a preposição. Se a frase usar que para retomar um nome, mantenha antes de que a ligação exigida.',
    'Qual forma segue a norma-padrão?', 'Preciso de ajuda.', 'Preciso em ajuda.', 'No sentido de necessitar, precisar pede de. Em indicaria outra ligação.',
    'A partir de “assisti ao filme”, qual construção mantém a regência formal?', 'O filme a que assisti.', 'O filme de que assisti.', 'Assistir no sentido de ver pede a nessa construção formal. O a acompanha o pronome que. De seria adequado com gostar.'
  ],
  por_12: [
    'Como saber se há dois sons de a',
    'Crase é a fusão de dois elementos. No caso mais comum, junta a preposição a pedida pela expressão anterior e o artigo feminino a do nome seguinte. O acento grave em à registra essa união.',
    '“Fui à feira.” Quem vai, vai a algum lugar. Dizemos a feira. Some a + a e obtenha à. Troque por mercado e confira “fui ao mercado”.',
    'Pergunte primeiro se o termo anterior exige a. Depois teste se o nome aceita artigo. Troque por um masculino equivalente. Se aparecer ao, há um bom indício de à. Antes de verbo no infinitivo, falta artigo.',
    'Complete “Comecei ___ estudar”.', 'a', 'à', 'Estudar é verbo. Apenas a preposição aparece. A forma à exigiria a segunda parte da fusão.',
    'Qual sequência completa “Visitei ___ escola e depois voltei ___ escola”?', 'a / à', 'à / à', 'Visitar liga-se diretamente ao objeto, como em visitei o colégio. Voltar a exige preposição, como em voltei ao colégio. Só a segunda lacuna recebe o acento.'
  ],
  por_13: [
    'Onde colocar me, te, se, o e lhe',
    'Esses pronomes podem acompanhar um verbo. Próclise significa antes dele, como em me viu. Ênclise significa depois, como em viu-me. Mesóclise coloca o pronome dentro de certas formas de futuro, como em dir-lhe-ei.',
    '“Ajude-me” é um pedido afirmativo. Ao negar, escreva “não me ajude”. A palavra não atrai o pronome para antes do verbo na norma-padrão.',
    'Localize o verbo e procure palavras que atraem o pronome, como não, nunca, ninguém e o pronome relativo que. No início de frase formal, evite começar com pronome átono.',
    'Qual forma segue a norma-padrão?', 'Nunca me avisaram.', 'Nunca avisaram-me.', 'Nunca tem sentido negativo e atrai me. A posição após avisaram ignora essa atração.',
    'Qual construção é adequada à escrita formal?', 'A pessoa que me chamou saiu.', 'A pessoa que chamou-me saiu.', 'Que retoma pessoa e introduz a oração que a caracteriza. Esse pronome relativo atrai me para antes de chamou.'
  ],
  por_14: [
    'Desmontar uma frase em partes',
    'Uma oração se organiza em torno de um verbo ou grupo verbal. Um período reúne uma ou mais orações. O sujeito é o termo sobre o qual se declara algo. O predicado traz essa declaração. O núcleo é a palavra central de um termo.',
    '“Chegaram as encomendas do bairro.” Reordene para “as encomendas do bairro chegaram”. O sujeito inteiro é as encomendas do bairro. O núcleo é encomendas.',
    'Marque os verbos. Reorganize cada oração. Pergunte quem ou o que recebe a declaração. Depois localize os complementos e as circunstâncias de tempo, modo ou lugar.',
    'Em “O carteiro trouxe cartas”, qual é o objeto direto?', 'Cartas', 'O carteiro', 'Trouxe o quê? Cartas. Quem trouxe? O carteiro, sujeito da oração.',
    '“A mãe do rapaz saiu para trabalhar.” O que indica para trabalhar?', 'Finalidade', 'Causa já ocorrida', 'Pergunte para quê ela saiu. Trabalhar é a finalidade pretendida. Para indicar causa, seria preciso apresentar o motivo como explicação, por exemplo “saiu porque foi chamada”.'
  ],
  por_15: [
    'Como descobrir a regra de um acento',
    'Sílaba tônica é a parte pronunciada com maior força. Conte do fim. Na oxítona é a última, na paroxítona é a penúltima e na proparoxítona é a antepenúltima. A sílaba forte pode existir sem acento escrito.',
    'Fale ca-FÉ, LÁ-pis e MÉ-di-co. Café é oxítona terminada em e. Lápis é paroxítona terminada em is. Médico segue a regra de que toda proparoxítona é acentuada.',
    'Separe as sílabas, marque a forte e veja a terminação. Ao comparar duas palavras, procure a mesma justificativa. Confira também o hiato, encontro de vogais em sílabas separadas, como em sa-í-da.',
    'Em “papel”, qual é a sílaba forte?', 'pel', 'pa', 'Diga pa-PEL. A força recai na última sílaba mesmo sem acento gráfico.',
    'Qual palavra recebe acento pela mesma regra de médico?', 'Lâmpada', 'Café', 'LÂM-pa-da e MÉ-di-co têm a antepenúltima forte. Ca-FÉ é oxítona e segue outra regra.'
  ],
  por_16: [
    'Escolher a grafia pelo sentido',
    'Ortografia define como escrevemos. Sons iguais podem ter grafias e funções diferentes. Mal costuma se opor a bem e mau a bom. Há pode indicar tempo decorrido. A pode indicar prazo futuro.',
    '“Ele dormiu mal.” Troque por dormiu bem. “Ele teve um mau dia.” Troque por bom dia. A palavra que cabe na troca revela a grafia.',
    'Leia a frase inteira. Teste uma substituição. Para os porquês, use por que quando couber por qual motivo, por quê no fim da pergunta, porque para explicar e porquê como nome com sentido de motivo.',
    'Complete “Cheguei ___ duas horas”, indicando tempo já passado.', 'há', 'a', 'Há equivale a faz. Para o futuro, diga “chegarei daqui a duas horas”.',
    'Complete “Não sei ___ ele saiu, mas conheço o ___ da discussão”.', 'por que / porquê', 'porque / por quê', 'A primeira lacuna comporta por qual motivo. Na segunda, o artigo o acompanha um substantivo equivalente a motivo. A outra combinação usaria uma explicação e uma forma de fim de pergunta.'
  ],
  por_17: [
    'O que a vírgula faz com o sentido',
    'A pontuação organiza relações entre partes do texto. O vocativo chama alguém e fica isolado. A vírgula não deve separar diretamente sujeito e verbo. Dois-pontos podem introduzir explicação, lista ou fala.',
    '“Ana chegou.” Ana é quem chegou. Em “Ana, chegue cedo”, o falante chama Ana. A vírgula separa o chamamento da ordem.',
    'Localize sujeito e verbo. Veja se há comentário intercalado. Retire esse comentário e confira se a frase permanece completa. Compare ainda se uma descrição separa um grupo menor ou apenas acrescenta informação.',
    'Em um pedido dirigido a Paulo, qual é a forma adequada?', 'Paulo, feche a janela.', 'Paulo feche a janela.', 'Paulo é o destinatário do pedido. A falta da vírgula deixa o vocativo sem o isolamento exigido.',
    '“Os alunos que estudaram passaram.” O trecho que estudaram faz o quê?', 'Delimita de quais alunos se fala.', 'Afirma que todos os alunos estudaram.', 'Sem vírgulas, a oração restringe o grupo. Em “Os alunos, que estudaram, passaram”, o comentário se aplica ao grupo inteiro mencionado.'
  ],
  por_18: [
    'A linguagem muda com a situação',
    'Variação linguística é a diversidade de usos de uma língua. Pode depender de região, época, grupo ou situação. Registro é o modo de falar ou escrever escolhido para a ocasião.',
    'A mesma pessoa manda “Oi, dá pra vir?” no grupo de amigos e escreve “Solicito sua presença” em um ofício. Mudaram o destinatário e a finalidade, não a região.',
    'Compare quem fala, com quem, onde e quando. Descubra o que mudou. Se o comando pedir escrita formal, preserve o sentido e ajuste as marcas de informalidade.',
    'Usar mandioca ou macaxeira conforme o lugar exemplifica qual variação?', 'Regional', 'Histórica necessariamente', 'A pista é o lugar. Para afirmar mudança histórica, precisaríamos comparar épocas.',
    'Qual versão formal preserva “A gente vai mandar o documento amanhã”?', 'Enviaremos o documento amanhã.', 'O documento foi enviado ontem.', 'Enviaremos mantém o grupo que fala e a ação futura. A segunda frase soa formal, mas altera o tempo e apresenta o envio como concluído.'
  ]
}
