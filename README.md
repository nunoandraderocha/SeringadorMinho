# Seringador do Minho · Almanaque 2027

Almanaque familiar e agrícola para o quintal em Ponte de Lima.

## Conteúdo
- Calendário mensal interativo de 2026 e 2027
- Calendário de pesca alargado, com espécies da bacia do Lima e estatutos de captura
- Guia de bivalves do estuário do Lima, com classificação sanitária oficial
- Guia dos rios Lima, Coura, Estorãos, Vez, Cabreiro e Ázere
- Calendário extensível por ano, com seleção automática do ano seguinte
- Pré-carregamento anual das marés do ano seguinte, em agosto, via GitHub Actions
- Fases da Lua com horas de Portugal continental
- Guia prático de enxertias: garfo, fenda, fenda inglesa, coroa e borbulha; calendário por espécie e épocas orientativas para o Alto Minho
- Guia do que fazer em cada fase da Lua, distinguindo tradição popular de evidência científica
- Trabalhos sazonais no quintal e pomar
- Notas para as árvores e plantas da família
- Aniversários, feriados nacionais e feriado municipal
- Vaca das Cordas e tradições de Ponte de Lima
- Meteorologia: ligações ao IPMA para previsão e avisos de Braga e Viana do Castelo
- Impressão / guardar em PDF

## Publicação
O site é estático e está preparado para GitHub Pages através do workflow em `.github/workflows/pages.yml`. O workflow `.github/workflows/update-data.yml` atualiza a meteorologia diariamente e prepara, a 1 de agosto, o ficheiro anual de marés do ano seguinte (`data/mares-AAAA.json`), sem substituir os dados do ano em curso.

URL prevista: https://nunoandraderocha.github.io/SeringadorMinho/

## Contexto para desenvolvimento
O ficheiro `memory.md` reúne a identidade do projeto, conteúdo, decisões editoriais, estrutura técnica e referências para continuidade do trabalho.

## Notas editoriais
As recomendações agrícolas são orientativas para o clima do Alto Minho. Ajustar à meteorologia, variedade e condições reais do solo. A identificação de “Maribel” está pendente de confirmação. As datas das Feiras Novas de 2027 devem ser confirmadas pelo Município.
