# Seringador do Minho — memória do projeto

> Documento de contexto para futuras sessões de desenvolvimento. Atualizar quando forem tomadas decisões ou adicionadas funcionalidades.

## Identidade e objetivo
- Nome: **Seringador do Minho**.
- Formato: almanaque agrícola e familiar digital, estático, com calendários navegáveis para 2026 e 2027 (2027 mantém o conteúdo editorial principal).
- Região de referência: Ponte de Lima e Alto Minho.
- Objetivo editorial: acompanhar o ano ao ritmo da terra, das estações, da Lua e das tradições locais; ajudar a cuidar do quintal, pomar e culturas e recordar datas da família.
- Idioma da interface e do conteúdo: português europeu (pt-PT).
- URL publicado: https://nunoandraderocha.github.io/SeringadorMinho/
- Repositório: https://github.com/nunoandraderocha/SeringadorMinho
- Publicação: GitHub Pages; workflow em `.github/workflows/pages.yml`. Site estático, sem backend conhecido.

## Estrutura atual da experiência
Navegação principal:
1. **Hoje** — painel diário para Ponte de Lima: data atual, tarefas sazonais, aniversários, feriados, tradição/santo, ideia de cultura e resumo do que fazer.
2. **Calendário** — calendário mensal interativo de 2027, navegação entre meses, apontamentos e agenda, fases da Lua e trabalhos do mês.
3. **O pomar** — fichas de árvores e cuidados sazonais.
4. **Família & tradições** — aniversários, feriados nacionais e municipal, tradições e festas de Ponte de Lima.
5. **Culturas & enxertias** — experiências de culturas novas e conteúdos práticos sobre propagação/enxertia.
6. **Meteorologia** — área acrescentada para consultar fontes oficiais do IPMA para o Alto Minho.

## Conteúdo agrícola e editorial
- Recomendações agrícolas são orientativas para o clima húmido do Alto Minho; adaptar ao estado do solo, variedade, microclima e meteorologia real.
- A Lua é apresentada como referência tradicional/cultural, não como regra científica. O estado do solo e do tempo prevalecem.
- Há conselhos mensais para horta, pomar, jardim e outros trabalhos, com ditados populares sazonais.
- O pomar inclui macieiras, pereiras, cerejeiras, figueiras, pessegueiros, ameixeiras (incluindo a variedade **‘Maribel’**), kiwis, dióspireiros, citrinos, castanheiros, kumquat, romãzeira, abacateiro e bananeira.
- **Ameixeira ‘Maribel’**: identificada pelo utilizador como uma ameixa/variedade de ameixeira. Aplicar cuidados gerais de ameixeira e evitar atribuir época de maturação específica sem confirmação da variedade e das condições locais.
- Cultura em destaque: batata-doce ‘Beauregard’, com polpa laranja; explicar que não é batata comum e pertence às Convolvulaceae.
- Outras experiências sazonais referidas incluem ervilhas, feijão-de-trepador e nabiças/grelos.

## Família e datas já integradas
Aniversários:
- 14 janeiro — Sara
- 31 janeiro — Carlos (neto)
- 14 março — Madalena
- 23 junho — Diana
- 11 agosto — Carlos
- 26 dezembro — Luís (neto)

Tradições e datas:
- Vaca das Cordas, Ponte de Lima (data indicada no calendário: 26 de maio; confirmar sempre com fontes municipais antes de tratar como data oficial definitiva).
- Feiras Novas em setembro — datas de 2027 por confirmar pelo Município.
- São Brás, Dia de Reis, São José, Santo António, São João, São Pedro, São Martinho.
- Feriado municipal: Dia do Foral de Ponte de Lima, 4 de março.
- Feriados nacionais de Portugal e feriados móveis calculados para 2027.

## Lua e marés
- Fases da Lua com horas de Portugal continental.
- Referência de marés de Viana do Castelo: previsão corrente da Tábua de Marés, incorporada na página Hoje. A vista inicial foi dimensionada para mostrar o dia atual e o seguinte; o botão «Ver mais marés» expande a área incorporada para consultar os dias seguintes. Link direto: https://tabuademares.com/pt/viana-do-castelo/viana-do-castelo/previsao/mares
- Página FCUL com tabelas anuais e gráficos: https://webpages.ciencias.ulisboa.pt/~cmantunes/hidrografia/hidro_mares.html
- Página geral de marés e gráficos:
  https://webpages.ciencias.ulisboa.pt/~cmantunes/hidrografia/hidro_mares.html
- As previsões apresentadas pela Tábua de Marés usam hora local. As tabelas anuais FCUL usam hora TU/UTC: coincide com a hora legal de Portugal continental no inverno; no verão acrescentar uma hora.
- Marés são previsões astronómicas para Viana do Castelo; não representam o nível observado do rio Lima nem incluem sobrelevação meteorológica.

## Meteorologia (IPMA)
- Fonte oficial: Instituto Português do Mar e da Atmosfera.
- Previsão 10 dias e horária por localidade:
  https://www.ipma.pt/pt/otempo/prev.localidade.hora/
- Previsão descritiva:
  https://www.ipma.pt/pt/otempo/prev.descritiva/
- Avisos meteorológicos:
  https://www.ipma.pt/pt/otempo/prev-sam/
- Avisos filtrados por distrito:
  - Braga: https://www.ipma.pt/pt/otempo/prev-sam/?p=BRG
  - Viana do Castelo: https://www.ipma.pt/pt/otempo/prev-sam/?p=VCT
- A página Meteorologia mostra automaticamente o intervalo da semana corrente (segunda a domingo), mas os links de previsão localidade abrem o seletor do IPMA; selecionar a localidade pretendida. Os links de avisos abrem diretamente o distrito.
- Não afirmar que os links de previsão por localidade já ficam pré-selecionados: a página IPMA usa seletores. Os avisos por distrito têm URLs específicas confirmadas.
- A previsão automática do IPMA é atualizada regularmente e pode divergir da previsão descritiva; consultar também avisos meteorológicos. Horários nas páginas IPMA podem estar em UTC.

## Direção visual atualizada
- Referências fornecidas:
  - https://nicepage.com/html-templates/preview/food-and-nutrition-service-6456619
  - https://nicepage.com/html-templates/preview/nutrition-consultations-6435258
- Intenção: linguagem visual editorial inspirada em sites de alimentação/nutrição, adaptada a um almanaque rural minhoto (não copiar literalmente os templates).
- Direção implementada no CSS:
  - hero fotográfico de paisagem agrícola com sobreposição verde escura;
  - tipografia Playfair Display nos títulos e DM Sans no texto;
  - paleta verde natural, creme, sálvia e dourado discreto;
  - navegação mais leve, secções com mais espaço, cartões planos e grelha editorial;
  - área Meteorologia com cartões por distrito.
- Manter acessibilidade, boa legibilidade e adaptação mobile. A interface tem de continuar funcional em ecrãs pequenos e imprimir/guardar em PDF.

## Implementação técnica
- Aplicação concentrada em `index.html`, com CSS e JavaScript inline.
- Sem framework ou build step identificado.
- Fontes externas Google Fonts: DM Sans e Playfair Display.
- O JavaScript calcula datas atuais para o painel Hoje; calendário e conteúdo agrícola são dados locais.
- A impressão usa `window.print()` e regras CSS de impressão.
- Workflow GitHub Pages: `.github/workflows/pages.yml`.
- Evitar reescrever dados de calendário/fases da Lua sem validar as fontes e datas.
- Quando alterar a aplicação, verificar:
  1. navegação de todas as tabs;
  2. calendário de 12 meses e seleção de dia;
  3. painel Hoje fora do ano 2027;
  4. aniversários e feriados móveis;
  5. impressão/PDF;
  6. layout responsivo;
  7. links externos e avisos IPMA.

## Histórico recente de implementação
- Criado o site estático Seringador do Minho 2027 e documentação README.
- Configurado workflow de deploy GitHub Pages.
- Adicionado painel diário e ilustração SVG do quintal.
- Corrigida lógica de feriados móveis e data sazonal.
- Adicionadas notas mensais inspiradas em almanaques tradicionais.
- Adicionada referência à tabela de marés de Viana do Castelo e esclarecida a conversão UTC/hora legal.
- Atualização visual editorial e secção Meteorologia acrescentadas em 15-12-2026.


## Fotografia de fundo e créditos
- O hero principal usa fotografia real da Ponte Romana/medieval e Rio Lima em Ponte de Lima.
- Ficheiro: `Ponte_de_Lima_Bridge.jpg`, autor Alejandro Piñero Amerio (Wikimedia Commons).
- Licença: Creative Commons Attribution-ShareAlike 4.0 (CC BY-SA 4.0); crédito e ligação à licença devem permanecer visíveis.
- Página da imagem e atribuição: https://commons.wikimedia.org/wiki/File:Ponte_de_Lima_Bridge.jpg
- Miniatura utilizada no CSS: https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a5/Ponte_de_Lima_Bridge.jpg/1920px-Ponte_de_Lima_Bridge.jpg
- Preferir imagens com licença identificada (Wikimedia Commons/CC ou autorização explícita) para as próximas secções; não reutilizar fotografias encontradas sem confirmar direitos.


## Galeria visual de culturas
- A secção “Culturas & enxertias” inclui cartões com fotografias, notas curtas e ligações para artigos da Wikipédia em português.
- Culturas ilustradas: batata-doce ‘Beauregard’, batata-doce roxa, ervilhas, feijão-verde de trepar, grão-de-bico e alho-francês de inverno.
- As imagens são servidas a partir do Wikimedia Commons via Special:FilePath; manter os créditos e ligações às páginas dos ficheiros/categorias e respeitar a licença individual.
- As fotografias são referências visuais, não identificação garantida de uma variedade comercial. A disponibilidade e adaptação das culturas devem ser confirmadas localmente.


## Galeria do pomar (15-12-2026)
- A secção “O pomar da família” passou a apresentar cartões visuais para cada árvore/fruteira já listada: macieiras, pereiras, cerejeiras, figueiras, pessegueiros, ameixeiras, kiwis, dióspireiros, citrinos, castanheiros, kumquat, romãzeira, ameixeira ‘Maribel’, abacateiro e bananeira.
- Cada cartão inclui imagem carregada do Wikimedia Commons, link para o artigo correspondente da Wikipédia em português e ligação à página do ficheiro no Commons para consultar autor/licença.
- As fotografias são ilustrativas da espécie/fruto, não uma identificação da variedade plantada. Preservar os créditos e confirmar a página/licença individual antes de reutilizar fora do site.
- Layout responsivo: três colunas em desktop, duas em tablet e uma em ecrãs estreitos.
- A nota sobre ‘Maribel’ foi corrigida: o utilizador confirmou que é uma variedade de ameixeira; não pedir nova confirmação da espécie.


## Distinção de dióspiros (15-12-2026)
- A secção do pomar separa agora o diospireiro tradicional/de abrir (fruto consumido muito maduro e macio, à colher) do diospireiro de roer/tipo maçã (fruto firme e crocante, não adstringente; exemplos de cultivares: Fuyu, Hana Fuyu e Jiro).
- A distinção é entre tipos/cultivares de *Diospyros kaki*, não duas espécies botânicas distintas. Referências consultadas: Agrogarante, Continente e Dorca Plantas.
- As duas entradas ainda usam uma fotografia genérica de dióspiro; substituir por fotografias próprias e identificadas de cada tipo quando possível.
- As macieiras Golden Delicious e Porta da Loja e a expressão “Maçã Rocha” aguardam clarificação da designação “Maçã Rocha”: nas fontes portuguesas consultadas, Rocha é a variedade de pera (“Pêra Rocha”), enquanto Porta da Loja é uma variedade regional de maçã com expressão no Minho. Não presumir que “Maçã Rocha” significa Pêra Rocha ou Riscadinha.


## Marés na secção Meteorologia (15-12-2026)
- O bloco de previsão de marés foi retirado da página “Hoje” e integrado na secção “Meteorologia”, junto das previsões IPMA.
- Título atualizado para “Marés em Viana do Castelo”, sem ano fixo; descrição explica consulta de preia-mares/baixa-mares, horas locais e alturas previstas.
- Mantido o iframe da Tábua de Marés e o botão “Ver mais marés” (expansão da área do iframe), além da ligação de referência FCUL.
- Reforçada a nota de rigor: previsão astronómica costeira, não equivale ao nível observado do rio Lima e não inclui efeitos meteorológicos/fluviais.


## Calendário multi-ano (15-12-2026)
- O calendário mensal permite alternar entre 2026 (ano corrente) e 2027, mantendo os 12 meses e a navegação mês a mês.
- Em 2026, aniversários da família, feriados nacionais/móveis e feriado municipal são calculados para o próprio ano. A Vaca das Cordas é posicionada na véspera de Corpo de Deus como referência tradicional; confirmar a data/programa municipal.
- Os trabalhos agrícolas e notas sazonais são comuns aos dois anos, pois representam tarefas típicas do mês para o Alto Minho.
- As fases lunares de 2027 mantêm os dados horários existentes. Para 2026 são apresentadas datas aproximadas calculadas pelo mês sinódico médio e identificadas explicitamente como aproximadas; não as tratar como efemérides oficiais.
- Ao abrir a página em 2026 ou 2027, o calendário seleciona automaticamente o ano e mês atuais.


## Cabeçalho editorial dinâmico (15-12-2026)
- No cabeçalho, o eyebrow passa a apresentar “Seringador do Minho”; o título principal apresenta a data corrente, atualizada no carregamento.
- A introdução foi reorganizada em três parágrafos orientadores: Semear, Plantar e Cuidar.
- Os três indicadores do cabeçalho mostram previsão meteorológica diária de Ponte de Lima (Open-Meteo, via API pública), estação do ano e fase lunar corrente. Meteorologia fica com fallback explícito se a API estiver indisponível.
- A fase lunar e a estação são calculadas no navegador para a data corrente; são indicadores de orientação e não efemérides astronómicas de precisão horária.


## Enxertias e trabalhos por fase lunar (31-12-2026)
- A secção “Culturas & enxertias” inclui agora um guia prático de enxertia de garfo (fenda, fenda inglesa e coroa) e de borbulha (em T e em chip), com preparação dos garfos, cuidados de execução e acompanhamento da pega.
- Incluído calendário sazonal orientativo para o Alto Minho: recolha/conservação de garfos e enxertias de fenda no fim do inverno; coroa na primavera quando a casca destaca; borbulha em T/chip no verão. A época real depende da espécie, cultivar, porta-enxerto, clima e estado vegetativo.
- Incluído guia das quatro fases lunares com tarefas tradicionalmente associadas: Lua nova (preparação e algumas sementeiras), crescente (culturas aéreas e transplantes), cheia (colheitas/observação da maturação), minguante (raízes, bolbos, podas e limpeza). A secção explicita que a influência lunar direta no crescimento vegetal não está comprovada de forma consistente e que o clima/solo/época agronómica prevalecem.
- Referências editoriais: Revista Jardins, artigos sobre tipos e épocas de enxertia, enxertias de verão e jardinagem com as fases da Lua.


## Calendário de enxertia por espécie (31-12-2026)
- A secção “Culturas & enxertias” deixou de apresentar apenas janelas genéricas e passou a incluir tabela específica para cada fruteira do pomar: macieira, pereira, cerejeira, pessegueiro, ameixeira/‘Maribel’, figueira, kiwi, dióspireiro, citrinos/kumquat, castanheiro, romãzeira, abacateiro e bananeira.
- Distingue épocas e técnicas de garfo e borbulha por espécie, com condições fenológicas e alertas de compatibilidade. A bananeira não é habitualmente enxertada: propaga-se por rebentos. Figueira e romãzeira são muitas vezes mais simples por estaca.
- Meses são janelas indicativas para o Alto Minho, não datas rígidas. Estado do porta-enxerto, variedade, altitude, microclima, tempo e técnica prevalecem. Em particular, pessegueiro recorre frequentemente à borbulha; macieira/pereira ao garfo no fim do inverno; citrinos à borbulha na estação de crescimento.
- Fontes: Revista Jardins (guia geral de enxertia e borbulha em T/chip), Agrotec (prunóideas), RHS e University of Georgia Extension para princípios e variação por espécie/região.
