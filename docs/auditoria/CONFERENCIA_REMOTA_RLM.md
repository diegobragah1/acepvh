# Conferência de Raciocínio Lógico-Matemático no GitHub

Base examinada: `99b67b9a0d646050f3b3d46a9405622c10543c01` (`origin/main`). A conferência abrangeu os enunciados, alternativas e comentários dos 40 exercícios autorais dos oito complementos, além da verificação de estrutura e concordância da letra do comentário nas 116 questões principais quando o comentário a nomeia explicitamente. A conferência principal anterior está em `docs/REVISAO_QUESTOES_RLM.md`. A leitura integral da teoria, dos mapas, dos cartões e das respectivas referências continua pendente.

| Aula | Questões principais | Respostas dos cinco complementos, em ordem, recalculadas ou reconhecidas pela relação formal |
| --- | ---: | --- |
| rlm_1 | 16 | 42 kits de 2 azuis e 3 verdes, 36 dias, 5 caixas, 24 divisores, 56/45 |
| rlm_2 | 13 | 600 imóveis, 5 p.p. e 25%, redução de 10%, 132 caixas, IIP 4% e IB 6 pela aritmética apresentada |
| rlm_3 | 14 | 480 L, 4,71 m³ e 4.710 L de água, resultado aritmético consistente com a concentração informada, 3h24, 60 m |
| rlm_4 | 10 | 12, 38, 8,3, intercepto 1.500 e taxa 40 sem proporcionalidade direta, média 8 |
| rlm_5 | 15 | p ∧ ¬q, contrapositiva, existe agente não vacinado, ¬p ∧ ¬q, verdadeira em todas as valorações |
| rlm_6 | 12 | 7, ¬p por Modus Tollens, 64, afirmação inválida do consequente, 20 |
| rlm_7 | 12 | 10, 30 sob a hipótese de pessoas distintas, 360, 34, 504 |
| rlm_8 | 24 | 3/10, quarta-feira, 1/3, 9 retiradas no modelo sem reposição, 10 etapas a partir do piso |

## Achados reproduzíveis

| Prioridade | Localizador | Achado e tratamento |
| --- | --- | --- |
| Alta | `src/data/deepening/matematica.ts`, todos os oito registros, campos `questions[].ans`. Renderização em `src/features/questions/QuestionCard.tsx:136`. | Todos os 40 gabaritos do complemento são A. O cartão exibe as alternativas na ordem original. Em uma sessão dedicada ao complemento, escolher sempre a primeira alternativa alcança 40/40 sem resolver os exercícios. Distribuir as posições e sincronizar gabaritos, letras dos comentários e referências a distratores. Preservar o significado das respostas salvas. |
| Alta | `src/data/deepening/matematica.ts:374`, questão 3 de `rlm_3`, resumo em 338 e cartão em 423–424 | Apresenta equivalência dimensional genérica entre ppm e concentração em massa por volume e atribui recomendação de aplicação do produto comercial ao Ministério da Saúde sem identificar produto, formulação e documento no item. O cálculo condicional pode ser ensinado com concentração em massa por volume explicitamente dada e cenário fictício. Remover a atribuição genérica até comprovação separada. |
| Média | `src/data/deepening/matematica.ts:361`, questão 2 de `rlm_3` | A altura informada é a da coluna de água. Determina os litros contidos, mas a capacidade total do tambor depende da altura interna total. Substituir capacidade por volume contido em litros ou informar que o tambor está cheio. |
| Média | `src/data/deepening/matematica.ts:463,526` e comentário da questão 4 de `rlm_4` | A teoria exige a ≠ 0, enquanto o comentário apresenta b ≠ 0 ao introduzir a função afim. Distinguir claramente as condições para função de primeiro grau e proporcionalidade direta e declarar a convenção adotada para funções constantes. No exemplo de vistorias o domínio aplicado é de inteiros não negativos. −37,5 é a raiz da extensão real, fora do domínio do problema. |
| Média | `src/data/deepening/matematica.ts`, questão 2 de `rlm_7`, comentário em 925 | A solução de 30 pressupõe ocupantes distintos, hipótese ausente do enunciado. Se uma pessoa puder acumular funções, as duas escolhas geram 36 possibilidades e essa alternativa está presente. Especificar um agente diferente para cada função. A distinção dos papéis basta para tornar a ordem relevante. |
| Média | `src/data/deepening/matematica.ts:1018` e questão 4 de `rlm_8` | A garantia de nove retiradas depende de não devolver os frascos. Enunciar sem reposição e demonstrar também o limite inferior: as primeiras oito podem incluir sete de outras categorias e somente um da categoria-alvo. |
| Baixa | `src/data/deepening/matematica.ts:1095`, questão 5 de `rlm_8` | A solução de dez etapas pressupõe partida no piso antes do primeiro degrau. Explicitar a referência inicial e usar esse cenário para contrastar com exemplos que exigem arredondamento para cima. |
| Baixa | `src/data/deepening/matematica.ts:165,199`, divisão inversamente proporcional de `rlm_2` | O procedimento por recíprocos precisa de valores não nulos. O exemplo por faltas admite naturalmente zero faltas, que torna o peso indefinido nesse modelo. Especificar critérios estritamente positivos na distribuição proposta. |

O conjunto das 116 questões principais apresenta quatro alternativas com textos distintos na comparação normalizada e nenhuma divergência detectada entre letras explícitas de gabarito e o índice salvo. Essa verificação não prova que distratores são semanticamente distintos nem valida aplicação técnica, autoria ou cobertura completa do edital. Os resultados da tabela são achados do diagnóstico, sem alterações no conteúdo.
