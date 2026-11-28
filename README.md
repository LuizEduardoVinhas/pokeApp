# PokéAPI Mobile — AV2 (Revisão 1)

Aplicativo mobile desenvolvido com **Ionic** e **Angular**, utilizando a arquitetura baseada em **NgModules** para consumir a PokéAPI.

---

## 🎯 Objetivo

Desenvolver uma aplicação com duas telas independentes para sortear e consultar Pokémon com IDs entre 1 e 100. A aplicação exibe o sprite oficial, o nome e o peso convertido para quilogramas (kg), além de indicadores de carregamento e mensagens de erro.

---

## 🚀 Tecnologias utilizadas

- **Ionic Framework** (v9)
- **Angular** (v22, NgModules / sem componentes standalone)
- **TypeScript**
- **RxJS / Observables** (`HttpClientModule`)
- **PokéAPI** (`https://pokeapi.co/api/v2/pokemon`)

---

## 📂 Estrutura do projeto

```text
src/app/
├── services/
│   └── pokemon.service.ts      # Serviço central de consulta à PokéAPI
├── home/
│   ├── home.page.ts            # Lógica da Tela 1 (sorteio aleatório 1-100)
│   ├── home.page.html          # Template visual da Tela 1
│   └── home.page.scss          # Estilos da Tela 1
├── pages/
│   └── pagina2/
│       ├── pagina2.page.ts     # Lógica da Tela 2 (sorteio independente 1-100)
│       ├── pagina2.page.html   # Template visual da Tela 2
│       └── pagina2.page.scss   # Estilos da Tela 2
└── app.module.ts               # Módulo raiz com HttpClientModule importado
```

---

## 🛠️ Como instalar e executar o projeto

### Pré-requisitos

- **Node.js** (versão LTS recomendada)
- **Ionic CLI** instalado globalmente:

```bash
npm install -g @ionic/cli
```

### Passo a passo

1. Clone o repositório, substituindo `<URL-do-repositorio>` pelo endereço Git correto:

   ```bash
   git clone <URL-do-repositorio>
   ```

2. Entre na pasta criada pelo clone:

   ```bash
   cd <diretorio-do-repositorio>
   ```

3. Instale as dependências:

   ```bash
   npm install
   ```

4. Inicie o servidor de desenvolvimento:

   ```bash
   ionic serve
   ```

O Ionic abrirá a aplicação no navegador, normalmente em `http://localhost:8100`.

> Se o projeto já estiver clonado, comece pelo passo 2 dentro da pasta do projeto.

---

## ✅ Funcionalidades

- A Tela 1 sorteia automaticamente um Pokémon ao abrir e permite sortear outro.
- A Tela 2 realiza seu próprio sorteio, independente da Tela 1, e oferece navegação de volta.
- Ambas as telas limitam o sorteio aos IDs de 1 a 100.
- O peso recebido da PokéAPI é dividido por 10 para conversão de hectogramas para quilogramas.
- A interface mostra o estado de carregamento e uma mensagem caso a consulta falhe.

---

## 🧪 Verificações

Execute os testes automatizados:

```bash
npm test -- --watch=false
```

Execute o lint:

```bash
npm run lint
```
