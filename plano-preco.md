# Plano de Precos e Empacotamento SaaS - VetCRM

Data da analise: 19/06/2026  
Produto: SaaS para gestao veterinaria com site publico, dashboard operacional, pets, tutores, agenda, prontuarios e assistente IA.

> Este documento e uma proposta comercial e de produto. Nao substitui revisao juridica, contabil, tributaria ou regulatoria antes do lancamento publico.

## 1. Resumo executivo

O VetCRM deve ser posicionado como um SaaS de gestao para clinicas veterinarias pequenas e medias, com entrada gratuita para aquisicao de usuarios e planos pagos baseados em valor operacional, nao em armazenamento.

Recomendacao de planos:

| Plano | Preco mensal sugerido | Preco anual sugerido | Perfil ideal |
| --- | ---: | ---: | --- |
| Inicial | R$ 0 | R$ 0 | Profissional autonomo, teste do sistema e validacao |
| Starter | R$ 129/mes | R$ 1.290/ano | Consultorio ou clinica pequena com equipe reduzida |
| Pro | R$ 249/mes | R$ 2.490/ano | Clinica em operacao com agenda ativa e prontuario recorrente |
| Enterprise | A partir de R$ 599/mes | Contrato anual | Redes, hospitais, multiplas unidades e necessidades customizadas |

Desconto anual recomendado: 2 meses gratis, equivalente a cerca de 16,7% de desconto.  
Nao usar plano com limite de armazenamento em GB. Usar limites por usuarios, unidades, pets ativos, atendimentos mensais, mensagens de IA e nivel de suporte.

## 2. Base de mercado

### Referencia brasileira direta

A Vetus, concorrente brasileiro de gestao para clinicas, pet shops e hospitais veterinarios, publica planos com precos a partir de:

- R$ 229,89/mes: ate 2 usuarios, cadastros, relatorios, agenda de servicos e contas a receber/pagar.
- R$ 252,89/mes: recursos do plano anterior, multiplos estoques, comissoes, esteira de atendimento e tabela de precos.
- R$ 287,39/mes: recursos avancados, modulo de laboratorio, esteira de exames, internacao, fila de atendimento, DRE e gestao de vacinas.
- Add-ons publicados: multi-filial por R$ 129,90/mes e pacote fiscal por R$ 149,90/mes.

Fonte consultada: https://vetus.com.br/new/

### Implicacao para o VetCRM

O VetCRM atual ainda nao possui financeiro, estoque, nota fiscal, laboratorio e internacao completos. Portanto:

- O Starter deve ficar abaixo da entrada da Vetus, pois atende clinicas menores e tem escopo mais enxuto.
- O Pro pode ficar proximo da faixa publicada pela Vetus, pois entrega a rotina principal: dashboard, pets, tutores, agenda, prontuarios e IA.
- O Enterprise deve ser vendido por contrato, pois multiunidade, suporte prioritario, onboarding e customizacoes aumentam custo operacional.

## 3. Funcionalidades atuais do projeto

Funcionalidades ja existentes ou estruturadas no `sistema`:

- Site publico em portugues para apresentacao do SaaS.
- Dashboard operacional.
- Cadastro, listagem, edicao e exclusao de pets.
- Cadastro, listagem, edicao e exclusao de tutores.
- Vinculo entre tutor e pets.
- Agenda de atendimentos.
- Filtros por status e tipo de atendimento.
- Edicao de agendamentos.
- Prontuarios e historico clinico por pet.
- Tipos de prontuario como consulta, vacinacao, cirurgia, exame e tratamento.
- Tela de detalhes do pet.
- Tela de detalhes do tutor.
- Assistente IA com contexto da clinica.
- Configuracao do agente de IA.
- Interface responsiva com sidebar e navegacao mobile.
- Botao de retorno do dashboard para o site.

Funcionalidades ainda recomendadas para producao SaaS:

- Autenticacao real por conta/tenant.
- Controle de permissoes por perfil.
- Banco de dados multi-tenant.
- Billing/assinaturas.
- Auditoria de acoes sensiveis.
- Exportacao de dados.
- Termos de uso, politica de privacidade e DPA.
- Backups operacionais e rotina de recuperacao.
- Logs de seguranca.
- Ambientes separados por cliente.

## 4. Estrategia de planos

### Plano Inicial - Gratis

Preco: R$ 0/mes  
Objetivo: aquisicao, demonstracao e validacao de pequenos profissionais.

Limites comerciais:

- 1 usuario.
- 1 unidade.
- Ate 25 pets ativos.
- Ate 25 tutores ativos.
- Ate 40 agendamentos por mes.
- Ate 40 registros de prontuario por mes.
- Ate 20 mensagens de IA por mes.
- Historico consultavel dos registros criados.
- Suporte por documentacao e comunidade.

Funcionalidades incluidas:

- Dashboard basico.
- Cadastro de pets.
- Cadastro de tutores.
- Vinculo tutor-pet.
- Agenda simples.
- Prontuario basico.
- Busca e filtros basicos.
- Acesso mobile responsivo.
- Assistente IA em modo demonstrativo.

Nao inclui:

- Perfis de permissao avancados.
- Multiusuario completo.
- Multiunidade.
- Auditoria detalhada.
- Exportacao completa.
- Suporte prioritario.
- Customizacao de marca.

Regra importante:

- Ao exceder limites, bloquear novos cadastros/agendamentos ate upgrade. Nao apagar dados existentes automaticamente.

### Plano Starter

Preco: R$ 129/mes  
Anual: R$ 1.290/ano  
Perfil: consultorio veterinario, profissional autonomo com recepcao ou clinica pequena.

Limites comerciais:

- Ate 3 usuarios.
- 1 unidade.
- Ate 300 pets ativos.
- Ate 300 tutores ativos.
- Ate 300 agendamentos por mes.
- Ate 500 registros de prontuario por mes.
- Ate 200 mensagens de IA por mes.
- Suporte por e-mail ou chat em horario comercial.

Funcionalidades incluidas:

- Tudo do Inicial.
- Dashboard operacional completo.
- Agenda com status de atendimento.
- Cadastro completo de pets e tutores.
- Prontuario por pet com historico.
- Filtros por especie, status, tipo de atendimento e tipo de prontuario.
- Edicao e exclusao controlada de registros.
- Assistente IA com contexto da clinica.
- Configuracao basica do agente IA.
- Exportacao simples em CSV para pets, tutores e agenda.
- Templates basicos de prontuario.

Nao inclui:

- Multiunidade.
- Auditoria avancada.
- SLA contratual.
- Onboarding individual.
- Permissoes granulares por cargo.
- Relatorios gerenciais avancados.

Add-ons permitidos:

- Usuario adicional: R$ 19/mes por usuario.
- Pacote adicional de IA: R$ 49/mes por 500 mensagens.

### Plano Pro

Preco: R$ 249/mes  
Anual: R$ 2.490/ano  
Perfil: clinica com equipe, agenda recorrente e necessidade de controle operacional.

Limites comerciais:

- Ate 10 usuarios.
- 1 unidade.
- Ate 2.000 pets ativos.
- Ate 2.000 tutores ativos.
- Ate 2.000 agendamentos por mes.
- Registros de prontuario por mes com politica de uso justo operacional.
- Ate 1.000 mensagens de IA por mes.
- Suporte prioritario em horario comercial.

Funcionalidades incluidas:

- Tudo do Starter.
- Perfis de usuario: administrador, veterinario, recepcao e leitura.
- Auditoria basica de alteracoes em dados sensiveis.
- Exportacao completa de dados da conta.
- Relatorios operacionais de agenda, pets, tutores e prontuarios.
- Templates personalizados de prontuario.
- Campos personalizados para pets e tutores.
- Lembretes internos de retorno, vacina e acompanhamento.
- Assistente IA com maior limite mensal.
- Historico de conversas da IA por usuario.
- Controle de acesso ao assistente IA.
- Pagina publica da clinica com dados basicos.
- Suporte a importacao inicial de planilhas.

Funcionalidades recomendadas para roadmap Pro:

- Notificacoes por e-mail.
- Confirmacao de consulta por link.
- Anexos em prontuario com politica de seguranca.
- Assinatura digital de registros quando juridicamente validada.
- Relatorios gerenciais com indicadores de recorrencia.

Add-ons permitidos:

- Usuario adicional: R$ 29/mes por usuario.
- Unidade adicional simples: R$ 129/mes.
- Pacote adicional de IA: R$ 79/mes por 1.000 mensagens.
- Onboarding assistido: R$ 499, pagamento unico.

### Plano Enterprise

Preco: a partir de R$ 599/mes  
Contrato recomendado: anual, com escopo definido em proposta comercial.  
Perfil: redes de clinicas, hospitais veterinarios, operacoes multiunidade, franquias e clientes com exigencias de seguranca ou integracao.

Limites comerciais:

- Usuarios conforme contrato.
- Multiplas unidades.
- Pets ativos conforme contrato.
- Tutores ativos conforme contrato.
- Agendamentos mensais conforme contrato.
- Mensagens de IA conforme pacote contratado.
- SLA e suporte conforme contrato.

Funcionalidades incluidas:

- Tudo do Pro.
- Multiunidade.
- Permissoes avancadas por unidade e funcao.
- Auditoria detalhada.
- Logs de acesso e acoes sensiveis.
- Exportacao completa programada.
- Ambiente com configuracoes especificas por cliente, quando necessario.
- Onboarding dedicado.
- Treinamento da equipe.
- Suporte prioritario com canal dedicado.
- Revisao periodica de uso e sucesso do cliente.
- Contrato com DPA/LGPD.
- Opcao de SSO, se tecnicamente implementado.
- Integracoes via API, quando implementadas e contratadas.
- Customizacao de marca e dominio.
- Relatorios consolidados por unidade.

Servicos opcionais:

- Migracao assistida de dados legados.
- Integracao com financeiro, fiscal, WhatsApp, e-mail ou ERP.
- Desenvolvimento de modulo especifico.
- Treinamento presencial ou remoto avancado.
- Consultoria de implantacao.

## 5. Matriz comparativa

| Funcionalidade | Inicial | Starter | Pro | Enterprise |
| --- | --- | --- | --- | --- |
| Site publico do produto | Sim | Sim | Sim | Sim |
| Dashboard | Basico | Completo | Completo | Completo multiunidade |
| Usuarios incluidos | 1 | 3 | 10 | Contrato |
| Unidades | 1 | 1 | 1 | Multiplas |
| Pets ativos | 25 | 300 | 2.000 | Contrato |
| Tutores ativos | 25 | 300 | 2.000 | Contrato |
| Agenda | Simples | Completa | Completa | Completa por unidade |
| Prontuario | Basico | Completo | Completo com templates | Completo com auditoria |
| Assistente IA | 20 mensagens/mes | 200 mensagens/mes | 1.000 mensagens/mes | Contrato |
| Busca e filtros | Basico | Sim | Sim | Sim |
| Perfis de acesso | Nao | Basico futuro | Sim | Avancado |
| Auditoria | Nao | Nao | Basica | Detalhada |
| Exportacao de dados | Nao | CSV simples | Completa | Completa e programada |
| Relatorios | Basico | Operacionais simples | Gerenciais | Consolidados por unidade |
| Importacao inicial | Nao | Nao | Planilhas | Assistida |
| Suporte | Comunidade/documentacao | Chat ou e-mail | Prioritario | Canal dedicado |
| Onboarding | Autoatendimento | Guiado por material | Opcional pago | Incluso |
| SLA | Nao | Nao | Nao | Contratual |
| Customizacao de marca | Nao | Nao | Parcial | Sim |
| API/integracoes | Nao | Nao | Roadmap | Contrato |

## 6. Politica de limites sem armazenamento em GB

Nao usar limites por GB nos planos. Isso evita vender uma restricao tecnica pouco clara para clinicas e reduz atrito comercial.

Usar estes limitadores:

- Usuarios ativos.
- Unidades.
- Pets ativos.
- Tutores ativos.
- Agendamentos por mes.
- Registros de prontuario por mes.
- Mensagens de IA por mes.
- Nivel de suporte.
- Nivel de auditoria.
- Nivel de exportacao.
- Nivel de customizacao.
- Numero de integracoes.

Politica recomendada:

- Dados clinicos criados durante assinatura ativa nao devem ser apagados automaticamente por downgrade.
- Downgrade deve bloquear novos registros acima do limite e manter consulta/exportacao.
- Contas inadimplentes devem ter periodo de carencia e comunicacao previa antes de suspensao.
- Exportacao de dados deve estar disponivel antes de encerramento definitivo.

## 7. Analise de regularidade e cuidados legais

### LGPD

O sistema trata dados pessoais de tutores e dados de rotina clinica vinculados a animais. Embora o paciente veterinario nao seja pessoa natural, os dados do tutor sao dados pessoais e podem se relacionar a informacoes de pagamento, contato, endereco e historico de atendimento.

Cuidados obrigatorios antes de vender:

- Ter Politica de Privacidade clara.
- Ter Termos de Uso.
- Ter DPA/Contrato de Tratamento de Dados para clientes B2B.
- Definir papel da clinica como controladora e do SaaS como operador, salvo fluxos em que o SaaS decida finalidade/propriedade de dados.
- Permitir acesso, correcao, exportacao e exclusao quando aplicavel.
- Registrar base legal por finalidade: execucao de contrato, cumprimento de obrigacao legal/regulatoria, legitimo interesse ou consentimento quando necessario.
- Criptografar dados em transito.
- Proteger credenciais e sessoes.
- Implementar controle de acesso por usuario.
- Ter rotina de backup e restauracao.
- Ter trilha de auditoria para prontuarios e dados sensiveis do negocio.

Fonte de referencia: Lei Geral de Protecao de Dados Pessoais, Lei 13.709/2018. Link oficial: https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/L13709.htm

### Assistente IA

Para evitar risco regulatorio e comercial:

- Nao apresentar a IA como substituta do medico-veterinario.
- Nao prometer diagnostico automatico.
- Nao prometer prescricao automatica.
- Usar texto de aviso: "A IA apoia organizacao e redacao, mas a decisao clinica e responsabilidade do profissional habilitado."
- Registrar quando respostas da IA forem usadas no prontuario.
- Permitir revisao humana antes de salvar qualquer sugestao clinica.
- Evitar usar dados reais de clientes para treinar modelos sem base legal e contrato especifico.

### Telemedicina e atendimento remoto

O produto atual deve ser vendido como gestao operacional e prontuario, nao como plataforma de telemedicina veterinaria.

Nao incluir nos planos, por enquanto:

- Consulta veterinaria remota como promessa principal.
- Diagnostico remoto automatizado.
- Prescricao remota automatizada.
- Atendimento emergencial remoto com garantia de resultado.

Se futuramente houver teleatendimento, validar com advogado e normas vigentes do CFMV/CRMV antes de comercializar.

### Publicidade e promessas comerciais

Evitar:

- "Diagnostico garantido".
- "Substitui veterinarios".
- "100% livre de erros".
- "Dados ilimitados" sem politica de uso justo.
- "Conformidade LGPD garantida" sem auditoria juridica e tecnica.

Usar:

- "Ajuda sua clinica a organizar dados para apoiar adequacao a LGPD."
- "Ferramentas de controle de acesso, exportacao e auditoria conforme o plano."
- "Assistente IA para apoio operacional e redacao, com revisao profissional."

### Tributario e cobranca

Antes de cobrar:

- Definir CNPJ, CNAE e emissao de nota fiscal de software/SaaS com contador.
- Verificar regime tributario.
- Mostrar preco final em reais no checkout.
- Informar renovacao automatica, cancelamento e politica de reembolso.
- Gerar recibos/notas conforme exigencia aplicavel.

## 8. Recomendacao de pagina de precos

Ordem visual:

1. Starter como plano recomendado para conversao.
2. Inicial como entrada gratuita.
3. Pro como plano mais popular para clinicas.
4. Enterprise com "fale com vendas".

Copy sugerida:

- Inicial: "Comece organizando sua rotina sem custo."
- Starter: "Para consultorios que precisam sair da planilha."
- Pro: "Para clinicas que querem operar com prontuario, agenda e IA."
- Enterprise: "Para redes e hospitais com multiplas unidades."

CTA:

- Inicial: "Criar conta gratis"
- Starter: "Assinar Starter"
- Pro: "Assinar Pro"
- Enterprise: "Falar com especialista"

## 9. Roadmap comercial recomendado

### Fase 1 - MVP vendavel

- Autenticacao.
- Multi-tenant.
- Billing.
- Planos e limites.
- Exportacao CSV.
- Termos, privacidade e DPA.
- Controle basico de permissoes.

### Fase 2 - Diferenciacao Pro

- Templates de prontuario.
- Relatorios.
- Auditoria basica.
- Importacao de planilhas.
- Lembretes de retorno/vacina.
- Historico de IA.

### Fase 3 - Enterprise

- Multiunidade.
- Auditoria detalhada.
- API.
- SSO.
- Customizacao de marca.
- SLA.
- Onboarding dedicado.

## 10. Conclusao

Os precos recomendados sao competitivos frente a uma referencia brasileira publicada que inicia em R$ 229,89/mes. O VetCRM pode entrar com Starter a R$ 129/mes para capturar clinicas pequenas e posicionar o Pro a R$ 249/mes como plano principal, mantendo Enterprise a partir de R$ 599/mes para operacoes maiores.

O modelo evita limites por armazenamento em GB e usa metricas que fazem sentido para a rotina veterinaria: usuarios, unidades, pets, tutores, agenda, prontuarios, IA e suporte.

Antes de lancar cobranca real, a prioridade e implementar autenticacao, multi-tenant, billing, termos juridicos, privacidade, exportacao de dados, controle de acesso e auditoria.
