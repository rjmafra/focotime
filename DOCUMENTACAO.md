# FocoTime · Documentação do produto

| | |
|---|---|
| **Versão** | 1.1.2 |
| **Data** | 10/12/2026 |
| **Desenvolvido por** | Rafael Mafra, com apoio do Claude (Anthropic) |
| **App** | https://rjmafra.github.io/focotime/ |
| **Código** | https://github.com/rjmafra/focotime |

## 1. Visão do produto

Cronômetro de foco para pessoas com TDAH, que costumam perder a noção do tempo e entrar em hiperfoco.

**Objetivo:** tornar o tempo visível, ajudar a começar, ajudar a parar sem perder o raciocínio e lembrar do corpo.

**Princípios de UX**
- Começar com um clique, para reduzir a paralisia inicial.
- Mostrar o tempo como forma (anel que esvazia), além do número.
- Avisar antes do fim, para preparar a transição.
- Linguagem sem culpa.
- Sem cadastro e sem servidor: os dados ficam no navegador.

**Inspirações:** timer físico redondo com aro giratório, um protótipo anterior do FocoTime (opções e painéis) e a visão de linha do tempo do Notion (Caixa de ideias).

## 2. Funcionalidades

### 2.1 Cronômetro
- Mostrador redondo com aro giratório, dígitos de sete segmentos e anel de 60 traços.
- Ajuste por giro, rolagem do mouse, setas do teclado, controle deslizante ou botões -5 e +5 (até 180 min).
- Botão central para iniciar, pausar e retomar.
- Dois modos: contagem regressiva e cronômetro livre (00:00).
- "Termina às hh:mm".
- Durante o foco: pausar, +5 min, reiniciar, terminar, ou parar anotando o próximo passo.

### 2.2 Início em 1 clique

| Card | Nome | Ícone |
|---|---|---|
| 5 min | Aquecer | 🔥 |
| 15 min | Só começar | 🚀 |
| 20 min | Ritmo curto | 🏃 |
| 30 min (padrão) | Foco leve | 🍃 |
| 45 min | Imersão | 🤿 |
| 60 min | Hora cheia | 🧱 |
| 90 min | Fluxo profundo | 🧠 |
| Livre | Cronômetro sem prazo | ♾️ |

### 2.3 Proteção contra o hiperfoco (regras de negócio)

| Momento | Comportamento |
|---|---|
| Faltam 5 min | Aviso para fechar o raciocínio |
| Falta 1 min | Aviso para anotar onde parou |
| Fim do tempo | Janela de decisão com som; o relógio passa a contar o excedente |
| +5 min de excedente | Segundo alerta, mais forte |
| +10 min de excedente | Alerta insistente, com som a cada minuto |
| A cada 20 min de foco | Check-in de autocuidado |
| Cronômetro livre, a cada 45 min | Janela sugerindo pausa |

Na janela de decisão: pausa de 5 ou 10 min, terminar a tarefa ou estender 10 min. São no máximo **2 extensões** por sessão. O limite é compartilhado entre a janela de decisão (que exige escrever o próximo passo), o botão **+5 min** e o **Reiniciar**. Reiniciar no primeiro minuto, ou no cronômetro livre, não gasta extensão. Ao reiniciar, o prazo recomeça e o tempo já gasto continua no histórico.

### 2.4 Autocuidado
- Contadores diários: gole de água 💧, soltar ombros 😌 e olhar longe 🔭.
- Dicas rotativas.
- Lista de cuidados ao iniciar uma pausa e respiração guiada durante ela.

### 2.5 Caixa de ideias
- Captura rápida de pensamentos, com data de lançamento opcional.
- Marcar como lançada, limpar concluídas, copiar tudo.
- **Baixar** em `.txt`. No Chrome e no Edge é possível escolher a pasta; nos demais, vai para Downloads.
- **Linha do tempo:** barra da criação até o lançamento, linha vermelha em "hoje" e etiquetas *Faltam X dias*, *É hoje*, *Atrasada*, *Sem data* e *Lançada*. Mostra até 180 dias para trás e 365 para a frente.

### 2.6 Colheita de hoje
- Minutos focados, blocos concluídos e lista de sessões com tempo previsto e real.
- Comparação das estimativas das últimas sessões com prazo (a partir de 3).
- Copiar resumo e limpar o dia (com confirmação por segundo clique).

### 2.7 Barra de tarefas e janela flutuante
- App instalável (PWA).
- Número no ícone com os minutos restantes ou decorridos, e um ponto quando o tempo estoura.
- Mini relógio flutuante, sempre visível, com minutos e segundos. Em janela baixa, mostra só o tempo e uma linha de progresso, para ficar sobre a barra de tarefas; ao aumentar a janela, volta o mostrador redondo.
- Tempo também no título da aba.

### 2.8 Preferências e compartilhamento
- Tema claro ou escuro, modo Zen, som ligado ou desligado, teste de som, notificações do sistema.
- Link compartilhável com tempo e atividade: `?min=25&tarefa=Relatorio`.

### 2.9 Atalhos

| Tecla | Ação |
|---|---|
| Espaço | Iniciar, pausar ou retomar |
| P | Mini relógio |
| M | Som |
| Z | Modo Zen |
| Setas (com o mostrador selecionado) | Ajustar minutos |

## 3. Instalação (usuário)

1. Abrir https://rjmafra.github.io/focotime/ no Chrome.
2. Clicar no ícone de instalar na barra de endereço, ou em **⋮ → Transmitir, salvar e compartilhar → Instalar página como app**.
3. Clicar com o botão direito no ícone da barra de tarefas e escolher **Fixar na barra de tarefas**.

## 4. Arquitetura técnica

HTML, CSS e JavaScript puros, sem framework e sem etapa de build.

| Arquivo | Função |
|---|---|
| `index.html` | Aplicação inteira: interface, estilos e lógica |
| `manifest.webmanifest` | Dados de instalação |
| `sw.js` | Funcionamento offline (busca na rede primeiro, usa o cache sem conexão) |
| `icon-192.png`, `icon-512.png` | Ícones |

**Recursos do navegador usados:** Web Audio (sons), Web Worker (relógio que não atrasa com a janela minimizada), Badging (número no ícone), Document Picture-in-Picture (mini relógio), File System Access (escolher a pasta), Notifications, Wake Lock (tela acesa), Clipboard e Web Share. Onde um recurso não existe, o app segue sem ele.

**Fontes:** Atkinson Hyperlegible (leitura) e Bricolage Grotesque (títulos), carregadas do Google Fonts. Sem internet, o app usa a fonte do sistema.

**Cálculo do tempo:** baseado no relógio do computador, por isso a sessão sobrevive a recarregar ou fechar a página.

### 4.1 Dados salvos

Chave `mare.v1` no `localStorage` (nome da primeira versão, mantido para não perder histórico).

| Campo | Conteúdo |
|---|---|
| `session` | Sessão em andamento |
| `log` | Até 200 sessões encerradas |
| `ideas` | Texto, criação, data de lançamento e situação |
| `nexts` | Próximo passo por atividade |
| `care` | Contadores do dia |
| `minutes`, `sound`, `theme`, `zen` | Preferências |

**Privacidade:** nada é enviado a servidores do app, e não há análise de uso. O GitHub (hospedagem) e o Google (fontes) recebem os acessos técnicos normais de qualquer site.

## 5. Publicar uma nova versão

1. Alterar os arquivos.
2. Atualizar a versão no rodapé e na meta `version` do `index.html`, e o nome do cache no `sw.js`.
3. Fazer commit, criar a tag (`vX.Y.Z`) e enviar para a branch `main` com a conta `rjmafra`.
4. O GitHub Pages publica em alguns minutos. Conferir o rodapé no link público.

## 6. Qualidade

**Testado** com simulação da passagem do tempo no navegador: ajuste do tempo, alertas, extensões, pausas, cronômetro livre, histórico, link com parâmetros, Caixa de ideias, linha do tempo, conteúdo do arquivo baixado (janela de salvar simulada) e publicação.

**Pendente de teste em uso real:** sons, notificações, atalhos de teclado, instalação no Chrome, número no ícone, mini relógio, janela de salvar, uso em celular e leitor de tela.

## 7. Limitações conhecidas

- Alertas só funcionam com o app aberto.
- Sem sincronização entre aparelhos; limpar os dados do navegador apaga o histórico.
- O número no ícone não mostra segundos.
- O mini relógio não se encaixa dentro da barra de tarefas nem escolhe a própria posição: a pessoa arrasta até o local desejado.
- No cronômetro livre, **Reiniciar** zera o tempo e a contagem dos avisos de 45 minutos.
- Encerrar a sessão e começar outra renova as 2 extensões.
- O app ainda não foi validado com usuários com TDAH, e não substitui acompanhamento profissional.

## 8. Próximos passos sugeridos

1. Testar durante uma semana com 5 pessoas com TDAH.
2. Medir se o alerta de +10 min ajuda a parar ou faz a pessoa fechar o app.
3. Observar se o limite compartilhado de extensões é entendido ou frustra.
4. Avaliar backup ou sincronização dos dados.
5. Conferir se o nome FocoTime está livre para uso como marca.

## 9. Histórico de versões

**1.1.2** (10/12/2026)
- Blocos redimensionados: relógio alinhado ao início rápido e autocuidado, e cards de início do mesmo tamanho.
- Mini relógio flutuante em formato fino.

**1.1.1** (10/12/2026)
- **+5 min** e **Reiniciar** passam a contar no limite de 2 extensões.

**1.1.0** (10/12/2026)
- Início em 1 clique com 8 cards, ajuste fino até 180 min.
- Autocuidado, Caixa de ideias com linha do tempo e download.
- Ícones, tema, modo Zen, atalhos, instalar e compartilhar.
- Atualizações passam a aparecer assim que o app abre com internet.

**1.0.0** (10/12/2026)
- Cronômetro com mostrador giratório e proteção contra o hiperfoco.
- App instalável, número no ícone e mini relógio.
- Publicação no GitHub Pages.
