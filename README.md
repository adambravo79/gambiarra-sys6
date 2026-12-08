# 🎲 GAMBIARRA.SYS6 (Foundry VTT)

Sistema de RPG narrativo infantil focado em criatividade, cooperação  
e consequências emocionais, ambientado no **Nó / Circuito**.

> A história vem antes das regras.  
> Os dados existem para perguntar:  
> **“Isso dá certo… ou o Nó reage?”**

---

> Ao iniciar o mundo pela primeira vez como GM, o sistema cria automaticamente  
> os compêndios **⚡ Poderes Gambiarra**, **🎒 Itens do Nó**, **📖 Aventuras do Nó**  
> e **🎭 Elenco & Entidades**, importando todo o conteúdo inicial sem setup manual.

---

## 📦 Versão atual

## [0.7.3] GAMBIARRA.SYS6 - v0.7.3

### Correções de Seed Automático e Ícones Nativos

- **Seed automático unificado (`init.js`):** Consolidado o hook `ready` assíncrono para criar e popular automaticamente os 4 compêndios (*Poderes*, *Itens*, *Aventuras* e *Elenco*) ao iniciar um mundo novo como GM.
- **Catálogo completo de 15 itens (`seed-compendiums.js`):** Priorizado o carregamento direto via `data/itens-no.json`, evitando que mundos novos herdem apenas os 4 itens legados do pack compilado antigo.
- **Ícones nativos do Foundry VTT:** Substituídos caminhos de ícones externos (`.webp`) por SVGs nativos do core (`icons/svg/*.svg`), eliminando erros `404 Not Found` no console.
  
### **v0.7.2 - Alinhamento Canônico, Itens Reativos & Aventura Pronta**

> O sistema agora **sabe quem o personagem é**, reage aos **BUGs** com itens  
> e já vem com uma **aventura completa pronta para jogar**.

---

## 🎭 Arquétipos do Nó

O sistema possui **10 arquétipos fixos oficiais**, que definem a identidade de cada personagem:

- A Atleta (4 / 1 / 1)
- A Gênio (1 / 4 / 1)
- A Líder (1 / 1 / 4)
- A Equilibrada (2 / 2 / 2)
- A Exploradora (3 / 2 / 1)
- A Guardiã (3 / 1 / 2)
- A Inventora (2 / 3 / 1)
- A Investigadora (1 / 3 / 2)
- A Amiga (2 / 1 / 3)
- A Diplomata (1 / 2 / 3)

Cada arquétipo define:

- valores base de **Corpo / Mente / Coração** (soma sempre = 6, mínimo 1)
- descrição narrativa, como ajuda o grupo e quando brilha
- poder sugerido e **item inicial**
- **tagline identitária**

### Comportamento pedagógico

- Atributos começam **travados**
- Somente o GM pode liberar via **Modo Livre**
- Ao desligar o Modo Livre, a ficha volta automaticamente para os valores do arquétipo
- Jogadores não fazem *build*: o arquétipo é a identidade mecânica

---

## 🧾 Ficha Viva & Entidades do Nó

### Ficha de Personagem

- **Header em dois pills:** imagem, nome editável, cadeado de estado e Modo Livre (GM) à esquerda; ícone, nome do arquétipo e tagline completa à direita.
- **Atributos visuais:** cards para 💪 Corpo, 🧠 Mente e ❤️ Coração, com barra de validação visível apenas para o GM em Modo Livre.

### Ficha de Entidade do Nó (NPC)

- Ficha enxuta focada em narrativa, com seletor de **Nível de Ameaça Típico** e bloco de **Comportamento & Como Lidar**.

---

## ⚡ Poderes Gambiarra

Poder Gambiarra é **resposta do Nó**, não escolha mecânica do jogador.

- Surgem durante a história em momentos de tensão emocional.
- Máximo: **2 por personagem**.
- Apenas o GM vê os controles de **Escolher Poder**, **Sortear Poder** e **Criar Poder (em mesa)**.

---

## 🎒 Itens do Nó

Itens são **extensões narrativas das escolhas do grupo**. Cada item possui **1 efeito travado**:

- ➖ **Reduzir dificuldade** *(mecânico - aplicado antes da rolagem)*
- 🟣 **+1 dado roxo** *(mecânico - somado automaticamente no Rolar Desafio)*
- 🐞 **Suavizar/anular BUG** *(reativo - acionado pelo botão `🐞` na ficha após um BUG)*
- 🪢 **Hackear o Nó** *(registro narrativo no chat)*
- 🔁 **Trocar atributo do desafio** *(registro narrativo no chat)*

### Tipos

- 🔸 **Consumível:** 1–3 cargas (🔋 / 🪫); fica hachurado e é absorvido pelo Nó no chat ao zerar.
- 🔹 **Relíquia:** permanente, acompanha o personagem.

---

## 🎲 Sistema de Rolagem

- Base: **d6** (pool igual ao atributo utilizado)
- **Dados roxos:** bônus narrativos vindos de itens ou boas ideias
- **Resultados:**
  - ✨ **Sucesso** (atinge os sucessos exigidos)
  - 🌟 **Sucesso Forte** (supera os sucessos exigidos)
  - 🐞 **BUG** (não atinge o mínimo - cria uma nova complicação narrativa, nunca trava a história)

---

## 📖 Conteúdo Pronto para Jogar

Ao criar um mundo com o sistema, o GM recebe automaticamente nos compêndios:

- **40 Poderes Gambiarra** catalogados em 5 categorias
- **15 Itens do Nó** (incluindo relíquias, consumíveis e itens estranhos)
- **Aventura Pronta:** *O Parque dos Pixels Perdidos* (5 páginas estruturadas para sessão de 60–90 min)
- **Elenco & Entidades:** 4 personagens pré-prontos e 3 entidades (*A Pessoa Estranha*, *Criatura de Erro* e *Sentinela de Observação*)

---

## 🛠️ Instalação & Compatibilidade

- **Foundry VTT:** v12+
- **Módulo recomendado:** *Dice So Nice!* (cores personalizadas por atributo e dado roxo)
- **Manifest URL:**

  ```text
  [https://raw.githubusercontent.com/adambravo79/gambiarra-sys6/main/system/system.json](https://raw.githubusercontent.com/adambravo79/gambiarra-sys6/main/system/system.json)

## 📜 Licença

Creative Commons BY-NC-ND 4.0  
Uso comercial proibido sem autorização do autor.

Autor: André "AdamBravo79" Nascimento
