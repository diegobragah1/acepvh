export const logica: Record<string,string> = {
rlm_5: `## O que uma letra representa

Imagine que você confere entregas. “O pacote 15 chegou ontem” é uma afirmação que pode ser verdadeira ou falsa. Talvez você ainda precise abrir o registro para descobrir. Mesmo assim, a frase já é uma proposição. Saber a resposta é diferente de existir uma resposta.

Escreva P no lugar da frase inteira. V significa verdadeiro e F significa falso. Na lógica clássica, mantenha o mesmo significado de P durante o raciocínio. Essa é a identidade. P não pode ser verdadeira e falsa ao mesmo tempo e no mesmo sentido. Essa é a não contradição. Entre V e F não há um terceiro valor. Esse é o terceiro excluído.

“Chegou?” pede informação. “Entregue o pacote” dá uma ordem. Nenhuma das duas admite V ou F. “x é maior que 3” depende de quem é x. É uma sentença aberta. Substitua x por 5 e terá uma proposição verdadeira.

? “7 é par” deixa de ser proposição por estar errada?
! Continua sendo proposição. Podemos classificá-la com segurança como falsa.

## Não, e, ou

P significa “a loja abriu”. Q significa “o caixa funcionou”. São proposições simples. Quando ligamos ou modificamos afirmações com operadores, obtemos uma proposição composta.

¬P ou ~P significa “a loja não abriu”. Inverta V para F ou F para V. Duas inversões devolvem o valor inicial. Se é falso que a loja não abriu, ela abriu.

P ∧ Q se lê “a loja abriu e o caixa funcionou”. Pense em dois requisitos obrigatórios. Um único requisito ausente derruba a frase inteira. A palavra “mas” também pode ligar duas afirmações que precisam valer juntas.

P ∨ Q se lê “a loja abriu ou o caixa funcionou”. Esse ou é inclusivo. Basta um fato verdadeiro. Os dois também servem. Já o ou exclusivo, que podemos escrever P ⊕ Q, exige exatamente um verdadeiro. Observe expressões como “mas não ambos”.

? Uma promoção aceita a apresentação de cupom ou cartão, inclusive ambos. Ana apresenta os dois. O que muda se a regra passar a exigir exatamente um?
! Pela primeira regra, Ana atende ao requisito. Pela segunda, apresentar os dois viola a exclusividade. Ela pode escolher apresentar só um. Com P e Q verdadeiros, P ∨ Q é V e P ⊕ Q é F.

## A seta como compromisso

Agora P significa “passei” e Q significa “ganhei o livro”. P → Q se lê “se passei, então ganhei o livro”. P é o antecedente, a condição. Q é o consequente, o resultado exigido.

Passei e ganhei. Compromisso atendido. Passei e não ganhei. Compromisso quebrado. Não passei e ganhei. O presente estava permitido. Não passei e não ganhei. A condição não se realizou. Só há quebra quando a seta parte de V e chega a F.

P é suficiente para Q porque passar basta para garantir o livro. Q é necessário para P porque, pela regra, não pode haver aprovação sem livro. Receber o livro sozinho não prova aprovação. “Passo somente se ganho o livro” continua sendo P → Q. A informação depois de “somente se” é necessária.

P ↔ Q significa “P se e somente se Q”. Exige a ida e a volta. Agora o livro também garante aprovação. As frases devem ter o mesmo valor, inclusive quando ambas são falsas.

? “Ter ingresso é necessário para entrar.” Qual fato vem primeiro na seta?
! Entrar → ter ingresso. Quem entra precisa ter ingresso. Ter ingresso pode não bastar para entrar, por exemplo, se o portão já fechou.

## Construa sua tabela sem decorar a ordem

Cada linha é um cenário possível. Para duas letras, segure P em V enquanto Q assume V e F. Depois segure P em F e repita. Leia nesta ordem os pares VV, VF, FV, FF.

Na coluna P ∧ Q escreva V, F, F, F. Só o primeiro par tem dois V.

Na coluna P ∨ Q escreva V, V, V, F. Só o último par tem dois F.

Na coluna P → Q escreva V, F, V, V. A segunda linha quebra o compromisso.

Na coluna P ↔ Q escreva V, F, F, V. Os valores coincidem na primeira e na última.

Cada nova letra distinta dobra os casos. Escrevemos 2ⁿ. O pequeno n é a quantidade de letras distintas. Escreva um fator 2 por letra e multiplique os fatores. Com três letras, 2 × 2 × 2 = 8. Repita as quatro linhas anteriores com a terceira letra verdadeira e depois falsa. Trabalhe primeiro os grupos entre parênteses.

? Quantas linhas exige (P ∧ Q) → ¬P? Quando a expressão falha?
! Quatro linhas, pois P aparece duas vezes mas continua sendo uma só letra. Só falha quando P e Q são verdadeiras. Nesse caso P ∧ Q é V e ¬P é F.

## Como classificar e comparar resultados

Uma tautologia é sempre verdadeira, como P ∨ ¬P. Uma contradição é sempre falsa, como P ∧ ¬P. Uma contingência muda conforme o cenário, como P → Q.

Duas expressões são equivalentes, símbolo ≡, quando suas colunas coincidem por inteiro. Uma implica logicamente a outra se nunca ocorre a primeira verdadeira com a segunda falsa. Isso exige apenas uma direção. “Comprei pão e leite” garante “comprei pão”. A volta falha se comprei só pão.

? P ↔ P é tautologia ou contingência?
! Tautologia. Se P for falsa, os lados ainda são iguais. Igualdade dos valores é a exigência da seta dupla.

## Negar uma frase inteira

Negar é descrever todos os casos em que a frase falha. “Trouxe pão e leite” falha quando falta pão, falta leite ou faltam ambos. Assim ¬(P ∧ Q) ≡ ¬P ∨ ¬Q. Já “trouxe pão ou leite” falha só quando faltam os dois. Assim ¬(P ∨ Q) ≡ ¬P ∧ ¬Q. São as leis de De Morgan.

Para negar P → Q, descreva a promessa quebrada. P aconteceu e Q faltou. Logo, ¬(P → Q) ≡ P ∧ ¬Q. Para manter o sentido da promessa original, negue essa quebra. Por De Morgan, ¬(P ∧ ¬Q) equivale a ¬P ∨ Q. Daí vem a regra de retirar a seta.

A contrapositiva de P → Q é ¬Q → ¬P. Ela preserva a promessa original. Retome o exemplo do livro. Se não ganhei o livro, não passei. A contrapositiva falha exatamente quando não recebi o livro apesar de ter passado.

? Negue “Se trabalho, então recebo ou ganho folga”.
! Trabalho e não recebo e não ganho folga. A condição precisa acontecer e as duas saídas precisam falhar. Negar só o pagamento deixaria aberta a possibilidade de folga.

## Q11 resolvida por dois caminhos

Em H → (L ∨ ¬O), imagine H como “Henrique trabalha”, L como “Lucas estuda” e O como “Otávio viaja”. Procure primeiro a quebra. Henrique trabalha, Lucas não estuda e “Otávio não viaja” é falso. Logo, Otávio viaja. Que regra impede exatamente essa cena? Se Henrique trabalha e Otávio viaja, Lucas estuda.

Agora confira pelos símbolos. Trate o grupo inteiro como resultado da seta. Retire a seta e obtenha ¬H ∨ L ∨ ¬O. Troque a ordem, como em “chá ou café” e “café ou chá”. Fica ¬H ∨ ¬O ∨ L. Os dois primeiros termos dizem que pelo menos um dos fatos H e O falha. Isso equivale a ¬(H ∧ O). Temos ¬(H ∧ O) ∨ L. Refaça a seta com o grupo H ∧ O como condição. Chegamos a (H ∧ O) → L, alternativa D.

? Por que (H ∧ ¬O) → L não serve?
! Faça H e O verdadeiros e L falso. A original falha. A proposta tem condição falsa e fica verdadeira. Uma única divergência elimina a equivalência.

## Todo, algum e nenhum

Um quantificador informa de quantos casos estamos falando. ∀ significa “para todo” e ∃ significa “existe pelo menos um”. Para negar “todo aluno veio”, apresente um aluno ausente. Para negar “algum aluno veio”, diga que nenhum veio. Para negar “nenhum aluno veio”, basta um presente.

Observe o alcance das palavras. “Todo aluno leu algum livro” permite livros diferentes. “Existe um livro que todos leram” exige o mesmo livro para todos.

? Qual é a negação de “todos os agentes visitaram todas as ruas”?
! Existe pelo menos um agente que deixou de visitar pelo menos uma rua. Uma única dupla agente e rua sem visita derruba a afirmação universal.`,
rlm_6: `## O que os fatos obrigam você a concluir

Imagine que uma loja promete enviar mensagem a cada compra aprovada. Você vê uma compra aprovada. Pode concluir que a mensagem foi enviada, aceitando a regra da loja. A regra e o fato observado são premissas, as informações que o problema manda aceitar. A passagem delas para uma nova afirmação é a inferência. O resultado é a conclusão.

Um argumento é válido quando não existe situação com todas as premissas verdadeiras e a conclusão falsa. Para derrubá-lo, basta inventar um cenário que respeite todos os dados e desminta a conclusão. Esse cenário é um contraexemplo.

Escreva A para “compra aprovada” e M para “mensagem enviada”. A → M significa “se A, então M”. Com A verdadeiro, temos M. Esse passo é chamado modus ponens. Se a mensagem não foi enviada, escreva ¬M. A compra não pode ter sido aprovada, pois isso quebraria a regra. Concluir ¬A assim é o modus tollens.

? Recebi mensagem. Posso garantir que a compra foi aprovada?
! Não. A loja pode ter enviado uma promoção. Isso respeita a regra e derruba a conclusão. Pelo mesmo motivo, uma compra recusada não garante ausência de mensagens.

## Q14 e a corrente de condições

Se comprar garante recibo e receber recibo garante um número, comprar garante um número. Esse encadeamento é o silogismo hipotético. Na ida, confirme o começo. Na volta, negue o fim. Não volte afirmando nem avance negando.

Na Q14, A representa assinatura, E envio, P parecer e R prorrogação. Escreva as duas regras separadas, A → E e E → P. A primeira garante envio quando há assinatura. A segunda garante parecer quando há envio. Em outra linha escreva ¬P ∨ R. O sinal ¬ nega a letra que vem em seguida. O sinal ∨ diz que pelo menos uma das saídas vale. O último dado, ¬R, elimina a prorrogação. Para a linha continuar verdadeira, somos obrigados a aceitar ¬P.

Agora percorra o desenho de trás para a frente. Sem parecer, não houve envio. Se houvesse envio, o parecer seria obrigatório. Sem envio, não houve assinatura, pelo mesmo motivo. A afirmação I diz que houve envio e cai. Restam II e III, alternativa C.

? Se o arquivo foi enviado, há protocolo. Se há protocolo, há número. Não há número. O que sabemos?
! Não há protocolo, pois ele exigiria número. Também não houve envio, pois ele exigiria protocolo. Comece pelo dado certo e retire uma possibilidade por vez.

## Desenhe as palavras todo, algum e nenhum

Um conjunto é um grupo de objetos. Um diagrama de Venn representa grupos com círculos. Para “todo ciclista é esportista”, desenhe o círculo dos ciclistas dentro do círculo dos esportistas. Pode haver esportistas fora do círculo menor.

Para “nenhum ciclista é nadador”, mantenha esses dois grupos sem membros em comum. Para “algum esportista é nadador”, coloque uma marca na parte compartilhada. “Algum” garante ao menos um. Uma regra com “todo” sozinha não garante que o grupo tenha membros.

? Todo aluno da turma A usa uniforme. Alguma pessoa de uniforme dança. Algum aluno da turma A necessariamente dança?
! Não. Coloque a pessoa que dança dentro do grupo de uniforme, mas fora da turma A. As duas informações continuam verdadeiras. O desenho mostra por que não podemos garantir a conclusão.

## Leia as chaves antes de contar

Em U = {1, 2, 3, 4}, U é o universo, a lista de objetos considerados. A = {2, 4} também pode ser descrito como o grupo dos números pares de U. A ordem e a repetição não alteram o conjunto. Assim {4, 2, 2} = A. Dois conjuntos são iguais quando têm exatamente os mesmos elementos.

Escreva 2 ∈ A para dizer que 2 pertence a A. Já 3 ∉ A significa que 3 não pertence. A ⊆ U significa que cada elemento de A está em U. Essa inclusão permite igualdade. Uma inclusão própria exige ainda que o conjunto maior tenha algum elemento a mais.

Um conjunto unitário contém um elemento. O conjunto vazio ∅ não contém nenhum. O conjunto {∅} é unitário porque contém uma caixa vazia. O universo deste exemplo é finito, com quatro elementos. Os inteiros positivos formam um conjunto infinito, pois sempre há um próximo.

? Se A = {2, 4}, quais são verdadeiras entre 2 ∈ A, {2} ∈ A e {2} ⊆ A?
! A primeira e a terceira. O número está na lista. A caixa {2} não está listada como objeto, mas seu único conteúdo pertence a A. Essa última verificação testa inclusão.

## Q19 e o conjunto das partes

P(X) é a coleção de todos os subconjuntos de X. Para X = {1, 2}, escolha nenhum, só 1, só 2 ou ambos. Obtemos P(X) = {∅, {1}, {2}, {1, 2}}. Cada elemento pode entrar ou ficar de fora. Com três elementos seriam 2 × 2 × 2 = 8 possibilidades. O vazio é subconjunto de qualquer conjunto porque não tem elemento que viole a inclusão.

Na Q19, coloque quatro cartões sobre a mesa. Eles mostram ∅, 1, {1} e {1, 2}. Juntos formam A. O cartão {1, 2} está presente, mas falta o cartão 2 sozinho. Por isso {1, 2} não é subconjunto de A. Já {1, {1}} é, pois há cartões para ambos os itens.

A interseção ∩ conserva o que aparece nas duas listas. Compare P(X) com A. Apenas {2} da primeira lista está ausente na segunda. A diferença A − {1} tira o cartão 1 e mantém o cartão {1}. Restam ∅, {1} e {1, 2}. A interseção P(X) ∩ A e a diferença A − {1} dão aqui a mesma lista, {∅, {1}, {1, 2}}. Se uma alternativa mantém o número 1 ou apaga a caixa {1} na diferença, descarte-a. A sequência da questão fica falsa, verdadeira, verdadeira, falsa. Letra C.

? Retirar {1} de A como objeto inteiro exige escrever qual diferença?
! A − {{1}}. A caixa externa indica a lista de remoção e a interna faz parte do objeto retirado.

## Q17 e as listas sobrepostas

A união ∪ inclui quem está em pelo menos um grupo. Se oito pessoas tomam chá, cinco tomam café e duas tomam ambos, contar 8 + 5 duplica duas pessoas. Retire uma cópia de cada uma. São onze pessoas. Num universo de quinze, quatro ficam fora da união. Esse grupo de fora é o complementar da união em relação ao universo.

Na Q17, H ∪ (R ∩ V) reúne a lista do histórico com quem tem ao mesmo tempo as pendências de residência e vacinação. Comece pelos parênteses. Dos 25 nessa dupla, oito já estão nos 52 do histórico. Inclua somente 25 − 8 = 17 novos. Resultado de 52 + 17 = 69, letra B.

Para três círculos, comece pelo centro comum aos três. Depois preencha cada dupla sem o centro. Por último, de cada total individual retire todas as regiões já preenchidas daquele círculo.

? Vinte pessoas leem A. Oito leem A e B, seis leem A e C, três leem os três. As duas contagens em pares incluem quem lê os três. Quantas leem só A?
! Ponha três no centro. As duplas exclusivas ficam com cinco e três. Só A recebe 20 − 3 − 5 − 3 = 9. Tirar oito e seis diretamente descontaria o centro duas vezes.

## Sequências de números, letras, palavras e figuras

Procure uma mudança que se repita. Em 3, 6, 12, 24, cada termo dobra. Em 2, 5, 10, 17, as diferenças são 3, 5, 7. Some 9 para chegar a 26. Se as mudanças alternam, examine as posições ímpares e pares separadamente.

Em B, D, F, avance duas letras até H. Em março, maio, julho, avance dois meses até setembro. Para figuras, siga separadamente direção, quantidade e preenchimento. Uma seta para cima, direita e baixo gira um quarto de volta por vez. Segue para a esquerda.

? Qual termo completa 1, 10, 2, 20, 3, 30, ... mantendo o padrão intercalado?
! Quatro. Nas posições ímpares aparecem 1, 2, 3. Nas pares aparecem 10, 20, 30. O próximo lugar é ímpar.

## Associação e Q16

Ana, Beto e Caio recebem, cada um, uma cor diferente entre azul, verde e vermelho. Ana recebe azul. Risque azul para os outros dois. Beto não recebe verde, então fica com vermelho. Sobra verde para Caio. Só elimine opções dos colegas quando a regra exigir exclusividade.

Na Q16, trate cada suspeito como culpado provisório e anote o valor de cada fala. Na hipótese Caio, Bruno acerta ao admitir Caio ou Davi. Caio erra ao negar sua culpa e a de Enzo, pois “e” exige dois acertos. A condição e o resultado da fala de Davi se realizam. Enzo erra ao acusar Davi de mentir. Fábio confirma Bruno e acerta. A linha V, F, V, F, V tem as duas mentiras exigidas. Letra D.

? Se Lia diz “a chave está aqui” e Rui diz “Lia mentiu”, podem ambos mentir?
! Não. Rui inverte a fala de Lia. Se ela erra, ele acerta. Se ela acerta, ele erra. Conte os valores das falas, sem presumir que culpados sempre mentem.`
}
