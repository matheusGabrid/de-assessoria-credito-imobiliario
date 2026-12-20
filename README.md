# DE Assessoria — Crédito Imobiliário

Site institucional da **DE Assessoria — Crédito Imobiliário**, feito para apresentar os serviços de assessoria em financiamento habitacional e facilitar o contato pelo WhatsApp e pelo e-mail.


## Como explicar este site em 30 segundos

> "É um site institucional estático e responsivo da DE Assessoria: abre bem no celular e no computador, apresenta os serviços de crédito imobiliário em seções numeradas — Sobre, Serviços, Como funciona, Simulador, Documentos, FAQ e Contato — e leva a pessoa direto para o WhatsApp ou e-mail. Não tem login nem banco de dados; o simulador SAC/Price é só ilustrativo."

## O que foi utilizado (explicação simples)

- **Site estático:** as páginas já vêm prontas; o navegador só mostra o conteúdo. Não existe área de login, cadastro de clientes nem banco de dados guardando informações de visitantes.
- **Responsivo:** o layout se adapta ao celular e ao computador, com menu próprio para telas pequenas.
- **Identidade visual autêntica:** preto e dourado metálico do banner da DE, selo **Profissional Certificado CA-600 ABECIP** e logo refeita em vetor com fundo transparente e dourado fosco — DE serifado sob o telhado com chaminé, sem caixa nem brilho forte, integrada à base escura do site (topo e rodapé).
- **Tipografia:** Neue Helvetica, com títulos grandes em estilo editorial.
- **Interações no navegador:** animações suaves ao rolar a página, serviços expansíveis (acordeão), seções numeradas, simulador SAC/Price com custo total e renda sugerida, comparativo SAC x Price, documentos por perfil (CLT, autônomo/MEI, imóvel), custos escondidos e FAQ.
- **Contato direto:** botões e formulário que montam a mensagem pronta e abrem o WhatsApp — (11) 95206-2466 e (13) 99750-2466 — e o e-mail financiaefinanciamentos@gmail.com. O formulário não guarda dados no site; ele só prepara a mensagem.

Python, MySQL e Docker **não** fazem este site funcionar; são competências do Matheus como estudante de ADS, não a tecnologia desta página.

## Seções do site

Seções numeradas, de 01 Sobre a 07 Contato, incluindo:

1. **Sobre** — apresentação da assessoria.
2. **Serviços** — serviços expansíveis, incluindo orientação sobre financiamento.
3. **Como funciona** — passo a passo do atendimento.
4. **Simulador** — SAC/Price ilustrativo, com custo total, renda sugerida e comparativo SAC x Price.
5. **Documentos** — documentos por perfil (CLT, autônomo/MEI, imóvel) e custos escondidos.
6. **FAQ** — perguntas frequentes.
7. **Contato** — formulário que envia a mensagem pronta para o WhatsApp, além dos dois números e do e-mail.

## Como rodar localmente (para quem for programar/editar)

1. Baixe ou clone o repositório.
2. Abra o arquivo principal da página (`index.html`) direto no navegador, **ou** sirva a pasta com um servidor local simples, por exemplo:
   - `python -m http.server 8000` e acesse `http://localhost:8000`
3. Teste sempre em duas larguras: celular e computador, conferindo menu, acordeão de Serviços, simulador e botões/formulário de WhatsApp.

Não é preciso instalar banco de dados nem criar conta para rodar o site.

## Onde editar

| O que mudar | Onde mexer |
|---|---|
| Textos das seções | No conteúdo da página, procurando pelo título da seção (Início, Sobre, Serviços, Como funciona, Contato) |
| Telefones/WhatsApp e e-mail | Nos links de contato (`wa.me/...` e `mailto:...`) — conferir os dois números antes de publicar |
| Cores preto/dourado | Nas variáveis/estilos principais do tema; manter o contraste do dourado sobre o preto |
| Logo, foto e selo CA-600 | Nos arquivos de imagem do projeto; não substituir o selo por outro sem conferir a certificação |
| Simulador SAC/Price | No trecho do simulador; ele é **ilustrativo** e não pode prometer taxa, parcela ou aprovação |

## Cuidados antes de publicar

- Não inventar taxa de juros, banco parceiro, prazo ou promessa de aprovação de financiamento.
- Conferir se os dois WhatsApps e o e-mail estão corretos e ativos.
- Revisar os textos para não repetir a mesma informação em várias seções.
- Publicar só depois da aprovação do Matheus. Sugestão de publicação gratuita para site estático: GitHub Pages, a partir do próprio repositório.

## Estrutura

A preencher na exportação para o GitHub, com os nomes reais dos arquivos (página principal, estilos, scripts e imagens). Este rascunho não inventa nomes de arquivo que ainda não foram conferidos.

## Autor

Matheus Alves — estudante de Análise e Desenvolvimento de Sistemas.


## Atualização Premium 2.0
- Mantida a identidade visual e a estrutura PWA original.
- Adicionados perfil do Diego, parceiros, Home Equity, melhorias de simulação (FGTS, comparação simultânea e WhatsApp), checklist do vendedor, SEO e transparência.
- WhatsApp Praia Grande confirmado: (13) 99750-2466.
- Antes de publicar, confirmar identificação empresarial/CNPJ, divulgação das instituições contratantes e dados de atendimento/privacidade de acordo com a realidade da operação. Não publicar depoimentos sem autorização.
- Para atualizar a versão no GitHub Pages, substituir index.html e sw.js; manter os demais arquivos, inclusive a verificação Google e os ícones. A pasta completa pode ser usada como cópia de segurança.

## Premium 3.0
- Nova capa com retrato de Diego Elias, proporção editorial, navegação responsiva e identidade preto/dourado/creme.
- Página `parceiros.html` e formulário independente, sem armazenamento próprio.
- Quatro simuladores: SAC/Price, estimativa por renda, custos de compra e comparação ilustrativa de portabilidade. Cálculos no navegador, sem garantia de crédito ou CET; nenhum dado é enviado automaticamente.
- Sitemap, metadados de compartilhamento, conteúdo educativo e prevenção de fraudes. Domínio próprio, CNPJ, testemunhos, métricas, indexação e integração privada de CRM dependem de informações, contas ou autorizações complementares.
- A política de privacidade permanece disponível; o usuário revisa e envia mensagens pelo WhatsApp. 
