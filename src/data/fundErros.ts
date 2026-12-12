export const erros: Record<string, string[]> = {
  '11': [
    'Leia a promessa antes de calcular',
    'Uma proposição é uma frase que pode ser verdadeira (V) ou falsa (F). Cada letra guarda uma frase inteira. ¬ significa “não” e troca V por F ou F por V. ∧ significa “e”, exige as duas verdadeiras. ∨ significa “ou”, aceita uma ou ambas. Os parênteses juntam frases. Leia P → Q como “se P, então Q”. A seta só falha quando P acontece e Q não acontece. O sinal ≡ indica que duas expressões dão o mesmo resultado em todos os casos.',
    '“Se você passar, vou lhe dar um livro.” Passou e ganhou? Promessa cumprida. Passou e ficou sem livro? Promessa quebrada. Se não passou, o presente era livre, então dar ou não dar não quebra a promessa. Há duas formas de a promessa ficar de pé. Ou você não passou, ou ganhou o livro. Daí P → Q ≡ ¬P ∨ Q.',
    'Imagine H como “Henrique trabalha”, L como “Lucas estuda” e O como “Otávio viaja”. Para quebrar H → (L ∨ ¬O), Henrique precisa trabalhar e as duas saídas precisam falhar. Lucas não estuda e “Otávio não viaja” é falso, ou seja, ele viaja. Reúna os dois fatos positivos como condição. Se Henrique trabalha E Otávio viaja, então Lucas estuda. Essa nova promessa quebra exatamente no mesmo caso. A regra de De Morgan explica o agrupamento. Dizer que pelo menos um dos dois fatos falha equivale a dizer que não acontecem os dois juntos.',
    'Se O é falsa, quanto vale ¬O?', 'Verdadeiro', 'Falso',
    'O sinal ¬ inverte o valor. Falso seria repetir O sem aplicar a negação.',
    'Se H e O são verdadeiras e L é falsa, qual é o valor de H → (L ∨ ¬O)?', 'Falso', 'Verdadeiro',
    'O é verdadeira, então ¬O é falsa. Dentro dos parênteses temos falso ou falso. A seta vai de verdadeiro para falso, justamente a promessa quebrada.',
    'Teste P e R verdadeiros, Q falso. A original é falsa. A dá verdadeiro porque ¬R é falso e a condição falha. B também dá verdadeiro porque Q é falso. C parece servir nesse teste, mas com as três letras falsas C dá falso e a original dá verdadeiro. D só falha quando P e R são verdadeiros e Q é falso, exatamente como a original.'
  ],
  '12': [
    'Desenhe os horários e conte as escolhas',
    'Cada espaço é uma posição. Multiplique quando uma escolha é seguida de outra. Some quando estiver separando possibilidades que não podem ocorrer juntas. O sinal ! depois de um número é o fatorial. Para ordenar três itens diferentes, há três escolhas para começar, duas para continuar e uma para terminar. Assim, 3! = 3 × 2 × 1 = 6.',
    'Você vai visitar Ana, Bia e Caio. Com Ana primeiro, sobram Bia e Caio em duas ordens. Com Bia primeiro, mais duas. Com Caio primeiro, outras duas. São seis roteiros. Se Ana e Bia precisarem ficar juntas, trate a dupla como um pacote. Ele pode ir antes ou depois de Caio e ter Ana ou Bia na frente. São 2 × 2 = 4 roteiros.',
    'Desenhe 1 2 3 | 4 5 6. A barra é o recreio. Escreva MM em dois espaços vizinhos do mesmo lado. Trocar M com M não cria horário novo. Com MM antes da barra, o espaço livre desse lado recebe Português. Arte já não pode ficar em primeiro. Com MM depois da barra, conte primeiro os 3 lugares possíveis de Português e as 6 ordens restantes. Para descontar os horários proibidos, fixe Arte no primeiro lugar. Português só pode ocupar 2 ou 3 e as outras duas matérias podem trocar de lugar. Perdem-se 2 × 2 horários.',
    'Quantas ordens existem para três livros diferentes?', '6', '3',
    'Três é só a escolha do primeiro livro. Para cada início há duas maneiras de terminar. Logo, 3 × 2 = 6.',
    'Quantas filas diferentes podemos escrever com M, M e P se os dois M ficam juntos?', '2', '4',
    'MMP e PMM esgotam as opções. Quatro contaria uma troca entre M e M que não muda a fila.',
    'A conta só uma ordem interna do par. B combina as seis ordens dos três blocos com AB ou BA, dando doze. C inclui as 24 filas, até as separadas. D deixa de contar parte dos casos. Confira pelas três posições do par, início, meio e fim. Cada posição permite duas ordens do par e duas de C e D, totalizando 3 × 2 × 2.'
  ],
  '13': [
    'Primeiro descubra quais sorteios ainda valem',
    'Probabilidade é a parcela dos resultados possíveis que atende ao pedido, quando todos têm a mesma chance. Na fração, o número de cima conta os casos favoráveis e o de baixo conta os permitidos. “Sabendo que” muda o grupo de baixo. “Pelo menos um” aceita um ou mais. “Exatamente dois” só aceita dois.',
    'Há fichas numeradas de 1 a 6. Uma foi sorteada e você sabe que é par. Risque 1, 3 e 5. Restam 2, 4 e 6. Para ser maior que 3 servem 4 e 6. A chance é 2/3, pois só três fichas continuam possíveis.',
    'C(10,3) é o número de grupos de três escolhidos entre dez. Primeiro preencha três vagas em ordem, com 10 × 9 × 8 escolhas. O mesmo trio aparece em seis ordens, pois há 3 × 2 × 1 maneiras de sentar as mesmas pessoas. Divida 720 por 6. Retire os trios só de mulheres, calculados por 6 × 5 × 4 dividido por 6. Agora conte os casos desejados. Há 4 × 3 dividido por 2 maneiras de formar o par de homens, porque trocar a ordem não cria par novo. Cada par admite seis escolhas de mulher.',
    'Num dado comum, sabendo que saiu número maior que 4, quais resultados sobraram?', '5 e 6', '4, 5 e 6',
    'Maior que 4 exclui o próprio 4. A segunda lista serviria para “maior ou igual a 4”.',
    'Entre Ana, Bia e Caio, sorteia-se uma dupla. Sabendo que Ana entrou, qual a chance de Bia também entrar?', '1/2', '1/3',
    'Só restam Ana com Bia ou Ana com Caio. Uma das duas serve. Usar três no denominador manteria a dupla Bia e Caio, já eliminada.',
    'A usa todas as dez duplas e ignora o aviso. B conta a mesma dupla de mulheres em duas ordens. C usa as seis duplas mistas mais a única dupla de mulheres, dando uma chance em sete. D usa cinco pessoas como base, mas o resultado sorteado é uma dupla.'
  ],
  '14': [
    'Siga a seta e aprenda quando voltar',
    'Uma premissa é um fato ou regra que aceitamos no problema. A conclusão precisa valer sempre que as premissas valerem. A → B significa “se A acontece, B acontece”. Saber A garante B. Saber que B faltou garante que A faltou, pois A sem B violaria a regra. Essa volta negando os dois lados é a contraposição. ¬ significa “não” e ∨ significa “ou”, podendo valer ambos.',
    'Toda encomenda entregue recebe registro. Se foi entregue, há registro. Se falta registro, não houve entrega, supondo que a regra seja sempre obedecida. Mas achar um registro não prova entrega. O sistema também pode registrar uma tentativa.',
    'Escreva assinatura → envio → parecer. A outra regra permite “não houve parecer” ou “houve prorrogação”. Como sabemos que não houve prorrogação, só resta a primeira saída. Agora volte uma seta por vez. Se tivesse havido envio, seria obrigatório existir parecer. Se tivesse havido assinatura, seria obrigatório existir envio. Teste cada afirmação com o que sobrou.',
    'Se a compra foi aprovada, saiu recibo. A compra foi aprovada. O que é certo?', 'Saiu recibo.', 'Pode faltar recibo.',
    'A condição aconteceu. Permitir que falte o recibo violaria justamente a única obrigação da regra.',
    'Se chove, a rua molha. A rua está molhada. Podemos ter certeza de que choveu?', 'Não.', 'Sim.',
    'Uma lavagem também pode molhar a rua. Para voltar com segurança seria preciso saber que a rua está seca e concluir que não choveu.',
    'A é obrigatória, pois a falta do relatório exclui vistoria. B criaria vistoria sem o relatório exigido. C inventa uma dispensa que a regra não prevê. D ignora que a ausência do resultado permite eliminar a causa indicada.'
  ],
  '15': [
    'Separe o tempo de uma peça da produção em uma hora',
    'Uma taxa informa quanto se faz por unidade, como folhetos por hora. O símbolo % significa “em cada cem”. Gastar 20% menos tempo significa usar 80 de cada 100 minutos anteriores, ou 0,8 do tempo. Para achar quantas peças cabem em um período, divida o tempo disponível pelo tempo de uma peça. Quanto menor o tempo por peça, mais peças cabem.',
    'Uma padaria leva 5 minutos por bandeja. Em 60 minutos cabem 60 ÷ 5 = 12. Ao cair para 4 minutos, cabem 60 ÷ 4 = 15. O ganho é de três sobre as doze antigas. Divida 3 por 12 para obter 0,25, ou 25%. Perceba que economizar um quinto do tempo rendeu um quarto a mais de produção.',
    'Uma impressora trabalhando uma hora representa uma hora de máquina. Seis impressoras por oito horas somam 48 horas de máquina por dia. Em cinco dias são 240. Divida os 24 mil folhetos por essas 240 horas para descobrir a taxa antiga. Divida a taxa por 0,8 para obter a nova. Em cada fase multiplique a taxa pela quantidade de máquinas e pelas horas trabalhadas. Ao mudar a equipe, desconte o trabalho já pronto antes de calcular os dias restantes.',
    'Após reduzir em 20% um tempo de 50 minutos, quanto resta?', '40 minutos', '30 minutos',
    'Um quinto de 50 é 10. Tire 10 de 50. Tirar 20 minutos confunde a porcentagem com uma quantidade fixa.',
    'Duas máquinas fazem 30 peças por hora cada. Juntas trabalham por três horas. Quanto produzem?', '180 peças', '90 peças',
    'Cada máquina faz 3 × 30 = 90 peças. Como são duas, dobre esse valor. Noventa conta só uma delas.',
    'A mede o fator do tempo por peça. B aplica os mesmos 20% diretamente à produção. C confunde oito minutos com um acréscimo de 8%. D vem de 10 ÷ 8 = 1,25. Para verificar sem meia peça, use 40 minutos. Cabiam quatro peças e agora cabem cinco. A razão é 5 ÷ 4.'
  ],
  '16': [
    'Teste uma hipótese de cada vez',
    'Hipótese é uma possibilidade provisória. Faça uma linha para cada suspeito e uma coluna para cada fala. V significa que a fala combina com a hipótese. F significa que a contradiz. “E” exige duas verdades, “ou” exige pelo menos uma. “Se X, então Y” só é falsa com X verdadeiro e Y falso. Quem diz “ele mentiu” inverte o valor daquela fala.',
    'A chave está na sala ou na cozinha, em um lugar só. Lia diz “está na sala”. Rui diz “não está na cozinha”. Se estiver na sala, ambos acertam. Se estiver na cozinha, ambos erram. Embora as frases pareçam diferentes, é impossível que só um tenha acertado.',
    'Na linha “Caio culpado”, avalie primeiro quem fala de fatos. Bruno aceita Caio ou Davi, logo basta Caio. A defesa de Caio inclui negar a própria culpa, o que já derruba o “e”. Aplique a regra da seta à fala de Davi. Só então avalie as referências a outras pessoas. Enzo inverte o resultado de Davi e Fábio repete o de Bruno. Conte as falas falsas, incluindo as de quem só comentou outra fala.',
    'Uma frase diz “chove E venta”. Chove, mas não venta. Como fica a frase?', 'Falsa', 'Verdadeira',
    'Só a primeira parte é verdadeira. Isso bastaria para “ou”. O “e” exige as duas.',
    'Lia mentiu. Rui diz “Lia mentiu”. Bia diz “Rui mentiu”. Quantas dessas três falas são falsas?', 'Duas', 'Uma',
    'Lia é F. Rui descreve o que ocorreu e é V. Bia acusa quem falou a verdade e é F. Contar apenas Lia ignora a segunda acusação.',
    'A faria as duas falas falsas. B reconhece a impossibilidade de uma única mentira. C faria as duas verdadeiras. D viola a informação inicial de culpado único. Antes de escolher um nome, confira se existe alguma linha que respeite todas as condições.'
  ],
  '17': [
    'Conte pessoas, sem repetir nomes',
    'Um conjunto é um grupo. A união ∪ reúne quem está em pelo menos um dos grupos. A interseção ∩ seleciona quem está nos dois ao mesmo tempo. Resolva primeiro os parênteses. Ao somar duas listas, cada nome repetido entra duas vezes. Retire uma cópia de cada repetição para deixar uma só.',
    'Na lista do café estão Ana, Bia e Caio. Na do chá estão Bia e Davi. Somando os tamanhos dá cinco, mas Bia aparece duas vezes. Subtraia uma cópia. São quatro pessoas diferentes, incluindo Bia.',
    'Em H ∪ (R ∩ V), forme primeiro a lista de quem tem residência E vacinação pendentes. Ela já tem 25 nomes. Compare-a com os 52 nomes de histórico pendente. Oito já estão lá. Circule só os 17 novos e acrescente-os aos 52. Uma pessoa que tenha apenas a pendência de residência não entra por esse segundo caminho.',
    'Quem pertence a R ∩ V?', 'Quem está em R e em V.', 'Quem está em apenas um dos dois.',
    'A interseção é a parte comum. Quem está em um grupo só fica fora dela.',
    'Doze pessoas usam ônibus e nove usam bicicleta. Quatro usam ambos. Quantas usam pelo menos um?', '17', '21',
    'Somar 12 + 9 dá 21 registros. Quatro são cópias extras, então 21 − 4 = 17 pessoas.',
    'A soma os sete repetidos mais uma vez. B soma as listas sem corrigir duplicatas. C acrescenta apenas 18 − 7 = 11 pessoas novas às 40. D calcula só quem está em A fora do outro grupo, excluindo gente que deveria entrar.'
  ],
  '18': [
    'Descubra quando dois ritmos voltam a coincidir',
    'Um ciclo é o trecho que se repete. Um múltiplo é o resultado de repetir uma quantidade inteira de vezes um mesmo tamanho. O mínimo múltiplo comum, abreviado MMC, é o primeiro número positivo que aparece nas duas listas de múltiplos. Ele mede o tamanho do trecho depois do qual os dois ritmos voltam juntos ao início.',
    'Um aviso toca a cada quatro minutos e outro a cada seis. Eles tocaram juntos agora. Liste 4, 8, 12 e depois 6, 12. Voltam a coincidir após 12 minutos. Em 26 minutos, sem contar o instante inicial, coincidem aos 12 e aos 24. Os dois minutos restantes não completam outra coincidência.',
    'Numere as letras de PORTOVELHO de 1 a 10. O número 6 aparece nas posições 6, 12, 18, 24 e 30 do primeiro trecho comum. Para achar a letra da posição 12, retire uma palavra inteira de dez letras. Sobra a segunda letra, O. Em 30 não sobra nada, então use a última letra, também O. Após 67 trechos de 30 posições chegamos a 2.010. Examine as 16 posições restantes desde o início do padrão. Uma coincidência pode caber mesmo sem completar todo o trecho.',
    'Qual é o MMC de 2 e 6?', '6', '12',
    'Os múltiplos de dois começam em 2, 4, 6. Seis também é o primeiro múltiplo positivo de seis. Doze é comum, mas vem depois.',
    'Um padrão de dez posições dá pontos nas posições 3 e 9. Quantos pontos aparecem até a posição 24?', '5', '4',
    'Dois blocos completos rendem quatro pontos. O trecho final de quatro posições inclui o terceiro lugar, na posição 23. Ignorar esse resto perde um ponto.',
    'A conta 12 e 24, múltiplos comuns de 3 e 4. B incluiria uma posição extra, mas a sequência começa em 1 e a próxima coincidência é 36. C conta todas as seis aparições de 4. D conta todas as oito letras C. Só interessam as simultâneas.'
  ],
  '19': [
    'Diferencie o objeto da caixa que o contém',
    'As chaves { } delimitam um conjunto. ∅ é um conjunto vazio. O símbolo ∈ pergunta se um objeto aparece diretamente na lista e ∉ significa que ele não aparece. Para testar se X é subconjunto de A, escrito X ⊆ A, abra X e procure cada item em A. P(X) reúne todos os subconjuntos de X. ∩ conserva itens comuns. A − B retira de A os itens listados em B.',
    'Imagine uma prateleira com uma moeda solta, uma caixa com outra moeda e uma caixa vazia. São três objetos à vista. Retire a moeda solta. Ainda restam as duas caixas, inclusive a vazia. Em símbolos, tirar 1 da lista 1, {1}, ∅ conserva {1} e ∅.',
    'Em A, marque quatro itens externos separados por vírgulas. A vírgula dentro de {1,2} pertence à caixa. O número 2 está lá dentro, mas não está solto em A. Por isso {1,2} pertence a A, embora não seja subconjunto de A. Para construir P({1,2}), escolha nenhum, só 1, só 2 ou ambos. Compare as quatro caixas obtidas com os objetos externos de A. Por fim, ao subtrair {1}, retire apenas o item listado dentro dessas chaves.',
    'Quantos elementos há em {∅}?', 'Um', 'Zero',
    'A caixa de fora contém um objeto, a caixa vazia. Zero seria a quantidade de elementos de ∅ sozinho.',
    'Se X = {{3}, 5}, o número 3 pertence diretamente a X?', 'Não.', 'Sim.',
    'Os elementos externos são {3} e 5. Para achar o número 3 seria preciso abrir a caixa interna. A pergunta sobre {3} como objeto teria resposta sim.',
    'A retira tanto o número quanto a caixa que contém 2. B preserva a caixa {2} e o conjunto vazio, retirando apenas o número solto. C retira a caixa em vez do número. D esvazia tudo, embora só um dos três objetos esteja na lista de remoção.'
  ]
}
