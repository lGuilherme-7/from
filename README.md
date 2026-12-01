# FORM. — Personal Workout

**Um treino de cada vez.**

Aplicação web de treinamento pessoal desenvolvida para proporcionar uma experiência simples, intuitiva e organizada na prática de exercícios físicos.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Status](https://img.shields.io/badge/Status-Funcional-FF8247?style=flat-square)
![Mobile First](https://img.shields.io/badge/Mobile-First-17191D?style=flat-square)

## Sobre o projeto

O FORM. é um projeto pessoal criado a partir da necessidade de organizar uma rotina de exercícios físicos em casa, utilizando os equipamentos disponíveis e eliminando a complexidade encontrada em aplicativos convencionais de treinamento.

A proposta é oferecer uma experiência visualmente agradável, objetiva e funcional, permitindo que o usuário concentre sua atenção no treino.

O projeto combina desenvolvimento web, design de interfaces, experiência do usuário e gerenciamento de estados em uma aplicação independente de serviços externos para sua execução principal.

## Acesso à aplicação

**Acesse:** [FORM. — Personal Workout](https://lguilherme-7.github.io/from/)
**Acesse:** https://lguilherme-7.github.io/from/

<!-- Substitua lGuilherme-7 pelo usuário do GitHub após a publicação. -->

A aplicação pode ser utilizada diretamente pelo navegador, tanto em dispositivos móveis quanto em computadores, sem necessidade de cadastro ou instalação obrigatória.

## Funcionalidades

### Organização dos treinos

- Planejamento semanal de segunda a domingo.
- Divisão de treinos Push, Pull e Legs.
- Treinamento complementar de abdômen.
- Cardio diário com bicicleta ergométrica.
- Domingo reservado para recuperação e atividades opcionais.
- Catálogo com 19 exercícios de musculação e abdômen.

### Execução dos exercícios

- Visualização individual dos exercícios.
- Fotografias reais de referência.
- Orientações de execução.
- Informações sobre carga e repetições.
- Controle individual das séries.
- Progressão entre exercícios e etapas.
- Possibilidade de pular exercícios ou encerrar sessões.

### Cronômetros inteligentes

- Descanso entre séries.
- Início automático ou manual.
- Cronômetro dedicado à prancha.
- Cronômetro de bicicleta ergométrica.
- Ajuste de duração durante a execução.
- Pausa e retomada das atividades.
- Sincronização baseada no tempo real.

### Personalização

- Configuração do nome do usuário.
- Registro dos equipamentos disponíveis.
- Definição do tempo padrão de descanso.
- Personalização da duração do cardio e da prancha.
- Preferências armazenadas localmente no navegador.

### Experiência visual

- Interface desenvolvida com abordagem Mobile First.
- Identidade visual minimalista.
- Tema escuro e superfícies de alto contraste.
- Navegação por toque e gestos.
- Fotografias locais com alternância diária.
- Tela de conclusão com resumo do desempenho.

## Organização semanal

| Dia | Treino principal | Abdômen | Cardio |
| --- | --- | --- | --- |
| Segunda-feira | Push | Sim | Sim |
| Terça-feira | Pull | — | Sim |
| Quarta-feira | Legs | Sim | Sim |
| Quinta-feira | Push | — | Sim |
| Sexta-feira | Pull | Sim | Sim |
| Sábado | Legs | — | Sim |
| Domingo | Recuperação | Opcional | Opcional |

## Tecnologias utilizadas

| Tecnologia | Aplicação |
| --- | --- |
| HTML5 | Estrutura semântica das interfaces |
| CSS3 | Estilização, responsividade e animações |
| JavaScript | Lógica, estados, navegação e interações |
| Web Storage API | Persistência das preferências |
| SVG | Ícones e identidade visual |
| Git e GitHub | Versionamento e distribuição |
| GitHub Pages | Hospedagem estática |

O projeto foi desenvolvido sem frameworks JavaScript ou dependências externas obrigatórias, priorizando simplicidade, autonomia e facilidade de manutenção.

## Arquitetura

O FORM. utiliza uma arquitetura client-side, na qual o processamento da aplicação acontece diretamente no navegador.

A lógica contempla:

- Gerenciamento dos estados da aplicação.
- Controle das sessões de treinamento.
- Renderização dinâmica das interfaces.
- Gerenciamento de cronômetros.
- Tratamento de eventos.
- Persistência das preferências.
- Seleção determinística de fotografias por data.

Não é necessário configurar um servidor de aplicação ou banco de dados para executar o projeto.

## Estrutura de arquivos

```text
FORM/
├── index.html
├── style.css
├── script.js
├── README.md
└── img/
    ├── push/
    ├── pull/
    ├── legs/
    ├── core/
    ├── cardio/
    ├── conclusao/
    └── recovery/
```

## Identidade visual

A identidade do FORM. foi desenvolvida para transmitir movimento, disciplina, consistência e progresso.

| Cor | Hexadecimal | Aplicação |
| --- | --- | --- |
| Charcoal | `#17191D` | Fundo principal |
| Orange | `#FF8247` | Destaques e ações |
| Ivory | `#F1EDE9` | Contraste e superfícies claras |
| Graphite | `#292E38` | Superfícies secundárias |

A interface prioriza hierarquia tipográfica, espaçamento, contraste, consistência visual e redução de elementos desnecessários.

## Fotografias

O aplicativo possui um catálogo de 26 categorias fotográficas e 54 variações locais.

As imagens são selecionadas de maneira determinística, permitindo alternância diária e mantendo a consistência visual durante uma sessão de treinamento.

O projeto utiliza fotografias reais, sem imagens de exercícios geradas por inteligência artificial.

Os direitos das fotografias pertencem aos respectivos autores e estão sujeitos às licenças de suas fontes originais.

## Execução local

Clone o repositório:

```bash
git clone https://github.com/lGuilherme-7/from.git
```

Acesse o diretório:

```bash
cd from
```

Abra o arquivo `index.html` diretamente no navegador.

Opcionalmente, execute um servidor HTTP local utilizando Python:

```bash
python -m http.server 8000
```

Acesse [http://localhost:8000](http://localhost:8000).

## Validação e qualidade

O projeto passou por uma auditoria de funcionamento em navegador Chromium, contemplando:

- Execução por arquivo local e servidor HTTP.
- Navegação pelos sete dias da semana.
- Validação das 26 categorias fotográficas.
- Verificação do carregamento das 54 variações.
- Verificação das interfaces e etapas de treinamento.
- Tratamento de falhas no carregamento de imagens.

A remada unilateral possui atualmente uma única fotografia aprovada, sendo a exceção à alternância diária do catálogo.

## Objetivos acadêmicos e técnicos

Além de atender a uma necessidade pessoal, o desenvolvimento do FORM. proporciona experiência prática nos seguintes fundamentos:

- Desenvolvimento front-end.
- Programação orientada a eventos.
- Manipulação do DOM.
- Gerenciamento de estados.
- Estruturas de dados.
- Persistência local.
- Algoritmos determinísticos.
- Desenvolvimento responsivo.
- Design de interfaces e experiência do usuário.
- Testes funcionais.
- Organização e manutenção de código.

## Progressive Web App (PWA)

O FORM. pode ser instalado sem alterar o layout: no Safari do iOS, use **Compartilhar > Adicionar à Tela de Início**; no Chrome para Android, use a opção de instalar ou adicionar à tela inicial oferecida pelo navegador. A disponibilidade varia por navegador e sistema.

O manifesto usa os ícones locais do FORM. e o aplicativo abre em modo independente quando a instalação é aceita. Após a primeira visita online, o Service Worker prepara o shell da aplicação e as fotografias usadas pelos sete dias para uso offline. A preparação pode falhar por falta de rede ou de armazenamento; nesse caso, o aplicativo permanece utilizável online e não deve ser considerado disponível offline até uma visita online bem-sucedida.

Em uma publicação nova, o cache atualizado é adotado com segurança na próxima abertura, sem limpar preferências locais ou interromper um treino em andamento. O projeto permanece compatível com GitHub Pages em `main` e `/(root)`; os caminhos são relativos para funcionar também em `/from/`.

## Estrutura PWA

```text
manifest.json          Metadados de instalação e ícones Android
sw.js                  Pré-cache do shell e das fotografias usadas pelo app
img/favicon/           SVG original e PNGs para instalação
```

## Privacidade

O FORM. não exige criação de conta, autenticação ou envio de informações pessoais para um servidor próprio.

As preferências são armazenadas localmente no navegador. A limpeza dos dados de navegação poderá remover essas configurações.

## Limitações

O FORM. foi desenvolvido para uma rotina pessoal de treinamento, com exercícios e equipamentos previamente definidos.

O aplicativo não substitui acompanhamento profissional de educação física ou orientação médica.

## Autor

**Ronald Guilherme**

Projeto pessoal de desenvolvimento de software, com foco em funcionalidade, experiência do usuário e aprendizado contínuo.

## Licenciamento

O licenciamento do código-fonte será definido pelo autor. As fotografias permanecem sujeitas às respectivas licenças de origem.

---

**FORM. — Personal Workout**

*O progresso é construído um dia de cada vez.*
