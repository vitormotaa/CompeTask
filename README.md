# ✅ CompeTask

**Aplicativo de gestão de tarefas com comunidades, check-ins, ranking e lembretes**

Projeto prático desenvolvido na UFCI-MG.

- 🎥 Vídeo de apresentação: https://www.youtube.com/watch?v=CObVgiK-ZSQ
- 📊 Slides de apresentação: https://canva.link/lmyxgekoowunc6t
- 📄 Documentação do projeto: https://docs.google.com/document/d/1Veavn-dIjW4U5Rd2aH3Iv_9yHVS68Fi1xd-SU-uw-Wk/edit?usp=sharing

**Contatos:** 
Email: matpereiracamposc@gmail.com e vitormotaazevedo@gmail.com
Instagram: @mateus_camposc e @vitoor_.o
GitHub: @MateusPereiraCamposCarvalho e @vitormotaa

---

## 📌 Sumário

- [📖 Sobre o Projeto](#-sobre-o-projeto)
- [❗ Problema e Motivação](#-problema-e-motivação)
- [💡 Proposta de Solução](#-proposta-de-solução)
- [🚀 Principais Funcionalidades](#-principais-funcionalidades)
- [🧩 Arquitetura do Sistema](#-arquitetura-do-sistema)
- [🛠️ Tecnologias Utilizadas](#️-tecnologias-utilizadas)
- [📡 Principais Endpoints da API](#-principais-endpoints-da-api)
- [🔐 Segurança do Sistema](#-segurança-do-sistema)
- [📁 Estrutura do Repositório](#-estrutura-do-repositório)
- [▶️ Como Executar o Projeto](#️-como-executar-o-projeto)
- [🔑 Variáveis de Ambiente](#-variáveis-de-ambiente)
- [📱 Gerando o App Android](#-gerando-o-app-android)
- [🧪 Testes](#-testes)
- [🎓 Contexto Acadêmico](#-contexto-acadêmico)
- [👨‍💻 Autores](#-autores)

---

## 📖 Sobre o Projeto

O **CompeTask** é um aplicativo para organizar tarefas e manter a constância nos estudos e no trabalho, combinando **produtividade pessoal** com **motivação coletiva**. O usuário cria e acompanha suas próprias tarefas, usa um cronômetro para registrar o tempo de execução e pode entrar em **comunidades**, onde as tarefas são compartilhadas, os membros comprovam a execução por meio de **check-ins com foto** e disputam posições em um **ranking**.

O sistema é composto por uma API REST (Spring Boot) e um aplicativo híbrido (Ionic + Angular + Capacitor) que roda no navegador e como app Android, com lembretes por **notificações locais** e **push (Firebase Cloud Messaging)**.

## ❗ Problema e Motivação

Organizar a rotina sozinho costuma falhar por falta de constância e de cobrança. Entre os problemas mais comuns:

- Tarefas espalhadas em anotações, mensagens e na memória;
- Esquecimento de prazos e falta de lembretes confiáveis;
- Pouca visibilidade do tempo realmente gasto em cada atividade;
- Ausência de motivação e de comprovação em tarefas feitas em grupo;
- Dificuldade de manter hábitos sem acompanhamento de outras pessoas.

## 💡 Proposta de Solução

O CompeTask reúne em um só lugar:

- 📝 **Tarefas pessoais** com prioridade, data de realização e lembrete;
- ⏱️ **Cronômetro** para medir o tempo de execução de cada tarefa;
- 👥 **Comunidades** públicas ou privadas com tarefas compartilhadas, chat e ranking;
- 📸 **Check-ins com foto** que comprovam a conclusão de tarefas da comunidade;
- 🔥 **Streak** (sequência de dias com atividade) para incentivar a constância;
- 🔔 **Lembretes** locais e por push, mesmo com o app fechado.

## 🚀 Principais Funcionalidades

### 👤 Usuários
- Cadastro, login e verificação de e-mail disponível
- Sessão persistente com renovação automática do acesso (token de sessão válido por 30 dias)
- Edição de perfil, foto (com ajuste/recorte) e exclusão de conta
- A exclusão desativa a conta. Para restaurá-la, cadastre o mesmo e-mail, confirme a restauração e informe a senha anterior; os dados existentes são preservados. Não há recuperação de senha por e-mail.
- Streak diário de atividade

### 📝 Tarefas pessoais
- Criação, edição e exclusão de tarefas
- Prioridade, data de realização, descrição e lembrete (data e hora)
- Marcação de conclusão (cancela o lembrete e remove notificações pendentes)
- Visualização por dia, com abas para todos os dias do mês e navegação entre meses

### ⏱️ Cronômetro
- Iniciar, pausar e retomar a contagem de tempo
- Tempo de execução salvo na própria tarefa

### 👥 Comunidades
- Comunidades **públicas** (entrada direta) e **privadas** (código e senha de acesso)
- Criação, edição e exclusão, com foto
- Tarefas compartilhadas entre os membros
- **Aba Membros**: lista de membros ativos, administrador em destaque e pontuação
- Saída da comunidade (o administrador não pode sair); o histórico de mensagens é preservado
- **Chat em tempo real** via WebSocket, com indicação de autores que já saíram
- **Ranking** por período: semanal, mensal e anual

### 📸 Check-ins
- Comprovação de tarefas da comunidade com descrição e foto
- Fotos armazenadas no Cloudinary
- Check-in remove a notificação pendente da tarefa e pontua no ranking

### 🔔 Notificações e lembretes
- Notificações em tempo real e histórico com marcação de lida
- **Notificações locais** agendadas no Android (funcionam offline)
- **Push via Firebase Cloud Messaging**, com reenvio automático por até uma hora em caso de falha
- Controle para não exibir o mesmo lembrete duas vezes (push e local)

## 🧩 Arquitetura do Sistema

O backend segue uma arquitetura em camadas:

```
Controller  →  recebe as requisições HTTP
Service     →  regras de negócio
Repository  →  persistência (Spring Data JPA)
DTOs        →  transferência segura de dados
Security    →  autenticação JWT e filtros
WebSocket   →  chat em tempo real (STOMP)
```

O frontend é organizado em **páginas** (rotas com carregamento sob demanda), **serviços** (consumo da API, push, lembretes, sessão), **modelos**, **interceptors** (autenticação e indicador de carregamento) e **guards** (controle de sessão).

```
App Ionic/Angular (web + Android)
        │  HTTP (REST) + WebSocket (STOMP)
        ▼
API Spring Boot ──► PostgreSQL
        ├──► Cloudinary (imagens)
        └──► Firebase Cloud Messaging (push)
```

## 🛠️ Tecnologias Utilizadas

### 🔙 Backend
- Java 21
- Spring Boot 3.5
- Spring Web, Spring Validation
- Spring Data JPA + Hibernate
- Spring Security + JWT (jjwt)
- Spring WebSocket (STOMP)
- PostgreSQL (driver MySQL também disponível no `pom.xml`)
- Cloudinary (armazenamento de imagens)
- Firebase Admin SDK (push)
- springdoc-openapi (Swagger UI)
- Lombok, Maven (wrapper incluído)
- Docker

### 🔜 Frontend
- Ionic 8 + Angular 20
- TypeScript
- Capacitor 8 (Android): Câmera, Notificações Locais, Push Notifications, Haptics, Keyboard, Status Bar
- STOMP.js + SockJS (chat em tempo real)
- RxJS
- SCSS

## 📡 Principais Endpoints da API

Todos sob o prefixo `/api/v1`. Exceto login, cadastro, renovação/saída de sessão e verificação de e-mail, todos exigem autenticação (`Authorization: Bearer <token>`).

| Recurso | Endpoints |
| --- | --- |
| **Usuários** (`/usuarios`) | `POST /` (cadastro) · `POST /login` · `POST /sessao/renovar` · `POST /sessao/sair` · `GET /checkEmail` · `GET /me` · `PUT /me` · `PATCH /me/foto` · `PATCH /me/excluir` |
| **Tarefas** (`/tarefas`) | `GET /minhas` · `GET /{id}` · `POST /` · `PUT /{id}` · `DELETE /{id}` · `PATCH /conclusao/{id}` · `PATCH /timer/{id}` · `POST /comunidade` |
| **Comunidades** (`/comunidades`) | `GET /` · `GET /publicas` · `GET /minhas` · `POST /` · `PUT /{id}` · `DELETE /{id}` · `PATCH /foto/{id}` · `POST /entrar/{id}` · `POST /entrar-privada` · `GET /{id}/acesso` · `GET /{id}/membros` · `DELETE /{id}/membros/me` · `GET /{id}/tarefas` · `GET /{id}/ranking` · `GET /{id}/mensagens` |
| **Check-ins** (`/checkins`) | `POST /` · `POST /imagens` · `GET /comunidade/{id}` · `DELETE /{id}` |
| **Notificações** (`/notificacoes`) | `GET /` · `PATCH /{id}/lida` · `POST /dispositivos` · `DELETE /dispositivos` |

- **WebSocket (chat):** endpoint `/ws-chat`, destinos de aplicação com prefixo `/app` e tópicos com prefixo `/topico`.

## 🔐 Segurança do Sistema

- 🔒 Autenticação com **JWT** e token de sessão renovável (revogado no logout)
- 🧾 Identidade do usuário obtida do token, nunca de IDs enviados pelo cliente
- ✔️ Validação de dados no backend
- 🛡️ Regras de negócio aplicadas no servidor (por exemplo, o administrador não pode sair da comunidade e só membros ativos acessam dados dela)
- 🧱 Uso de DTOs para não expor dados sensíveis
- 🔑 Segredos (JWT, Cloudinary, banco, credenciais do Firebase) lidos de **variáveis de ambiente**, nunca versionados

## 📁 Estrutura do Repositório

```
CompeTask/
├── competask_insomnia.yaml          # Coleção de requisições da API
├── pp_competask_backend/
│   └── pp_competask/                # API Spring Boot
│       ├── Dockerfile
│       ├── pom.xml
│       └── src/main/java/br/cefetmg/pp_competask/
│           ├── config/              # WebSocket
│           ├── controller/          # Endpoints REST
│           ├── dto/                 # Objetos de transferência
│           ├── model/               # Entidades JPA
│           ├── repository/          # Repositórios Spring Data
│           ├── security/            # JWT e Spring Security
│           └── service/             # Regras de negócio
└── pp_competask_frontend/           # App Ionic + Angular
    ├── android/                     # Projeto Android (Capacitor)
    └── src/app/
        ├── pages/                   # Telas (login, tarefas, comunidades, timer...)
        ├── services/                # Consumo da API, push, lembretes, sessão
        ├── models/                  # Interfaces de dados
        └── components/              # Componentes reutilizáveis
```

## ▶️ Como Executar

**Pré-requisitos:** Java 21+, Node.js + npm, Ionic CLI (`npm i -g @ionic/cli`), PostgreSQL e uma conta no [Cloudinary](https://cloudinary.com/).

```bash
# 1. Clonar
git clone <url-do-repositorio>
cd CompeTask

# 2. Banco (as tabelas são criadas automaticamente)
psql -U postgres -c "CREATE DATABASE pp_bd_competask;"

# 3. Backend (http://localhost:8080 | Swagger em /docs)
cd pp_competask_backend/pp_competask
export CLOUDINARY_CLOUD_NAME=... CLOUDINARY_API_KEY=... CLOUDINARY_API_SECRET=...
./mvnw spring-boot:run        # Windows: mvnw.cmd spring-boot:run

# 4. Frontend (em outro terminal)
cd pp_competask_frontend
npm install
ionic serve
```

> ⚠️ O frontend aponta por padrão para `https://studious-lamp-qv964qgqg996h9wrv-8080.app.github.dev/`. Para usar o backend local, troque `API_URL` em `src/app/services/*.service.ts` por `http://localhost:8080/api/v1/...` e `WS_URL` em `chat.service.ts` por `ws://localhost:8080/ws-chat/websocket`.

**Variáveis opcionais:** `DATASOURCE_URL`, `DATASOURCE_USER`, `DATASOURCE_PWD`, `JWT_SECRET`. Os padrões em `application.yaml` funcionam para desenvolvimento local.

## 🎓 Contexto Acadêmico

O CompeTask foi desenvolvido como projeto prático na **UFCI-MG**, integrando conhecimentos de:

- Programação Orientada a Objetos
- Desenvolvimento Web e Mobile
- Banco de Dados
- Arquitetura de Software e APIs REST
- Integração entre Frontend e Backend
- Boas práticas de engenharia de software

## 👨‍💻 Autores

Mateus Pereira Campos Carvalho · Vitor Mota Azevedo
Técnico em Desenvolvimento de Sistemas — UFCI-MG
Campus Timóteo
