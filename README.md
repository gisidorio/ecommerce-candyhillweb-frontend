# 🎨 CandyHill Web (Angular)

Aplicação frontend desenvolvida em Angular para consumo da API do sistema de e-commerce CandyHill, com foco em organização, integração com backend e experiência do usuário.

---

## 🚀 Sobre o Projeto

O **CandyHill Web** é a interface do usuário do sistema de e-commerce, responsável por consumir a API backend e fornecer uma experiência de navegação intuitiva.

A aplicação permite visualizar produtos, gerenciar o carrinho e interagir com funcionalidades inteligentes baseadas em IA.

---

## 🧠 Diferenciais

* Integração com API REST desenvolvida em .NET
* Consumo de recomendações inteligentes com uso de IA
* Organização baseada em boas práticas do Angular
* Separação de responsabilidades (components, services, models)
* Código limpo e de fácil manutenção

---

## 🛠️ Tecnologias Utilizadas

* Angular
* TypeScript
* RxJS
* HTML5 / CSS3
* TailwindCSS (caso esteja usando)
* Integração com API .NET

---

## 📦 Funcionalidades

* Listagem de produtos
* Visualização de detalhes do produto
* Adição de itens ao carrinho
* Exibição de recomendações inteligentes
* Comunicação com backend via HTTP

---

## 🔗 Integração com Backend

A aplicação consome a API:

👉 CandyHill API (.NET)

Responsável por:

* Autenticação
* Gestão de produtos
* Gestão de pedidos
* Regras de negócio
* Integração com IA

---

## 🏗️ Estrutura do Projeto

```id="y3eq3j"
src/
 ├── app/
 │    ├── components/
 │    ├── services/
 │    ├── models/
 │    ├── pages/
 │    └── shared/
```

---

## ▶️ Como Executar o Projeto

### 1. Instalar dependências

```bash
npm install
```

---

### 2. Rodar a aplicação

```bash
ng serve
```

---

### 3. Acessar no navegador

```
http://localhost:4200
```

---

## ⚙️ Configuração da API

Verifique o arquivo de ambiente:

```id="9dfm3y"
environment.ts
```

Configure a URL da API:

```typescript
export const environment = {
  apiUrl: 'https://localhost:xxxx'
};
```

---

## 🎯 Objetivo do Projeto

Este projeto foi desenvolvido com o objetivo de:

* Praticar desenvolvimento frontend com Angular
* Integrar frontend com backend em .NET
* Aplicar boas práticas de organização de código
* Demonstrar um sistema completo (Full Stack) em portfólio

---

## 📈 Próximos Passos

* Implementar autenticação (login/logout)
* Melhorar UI/UX
* Integração completa com carrinho persistente
* Deploy em ambiente cloud
* Melhorar consumo de recomendações com IA

---

## 👨‍💻 Autor

Gabriel Gonçalves Isidorio
Desenvolvedor .NET

Focado em backend, APIs e arquitetura limpa, com conhecimento em frontend Angular para construção de aplicações completas.
