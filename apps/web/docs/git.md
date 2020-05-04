# TL;DR
This repo adopts the `git-flow` branching model and naming conventions.

If you are not familiar with the `git-flow` branching model, please read:
1. [The original full article from Vincent Driessen](https://nvie.com/posts/a-successful-git-branching-model/)
2. [This tutorial from Atlassian team](https://www.atlassian.com/git/tutorials/comparing-workflows/gitflow-workflow) that also does a great job explaining how `git-flow` branching model works

# Git

Esta doc busca definir os principais padrões git do projeto e definir as principais guidelines que um desenvolvedor deve
seguir para atuar na base

## 1 Branches

Nosso processo terá duas branchs primárias:

- `devel`:  Branch com a versão estável em desenvolvimento.
- `feature_branches`: Branches criadas por desenvolvedores contendo features para plataforma.

Não teremos uma branch de release, cada release to app terá **git tag** como referência. Tags beta serão geradas na develop utilizando o padrao v0.0.1_b e poderão ser publicadas para staging. Após aprovação de uma versão o código é mergeado na master e tageado no commit de merge em uma tag sem os caracteres '_b' definindo uma release de produção que pode ser deployada para o S3.

---

## 2 Padrões Git

### 2.1 Action Types

Action Types determinam quais ações estão sendo realizadas em uma determinada branch ou commit. Os tipos de `ACTION_TYPE` que estamos usando são:

- `fea` - funcionalidade
- `enh` - Melhoria
- `fix` - Correções
- `ref` - Refatoração
- `oth` - Other

### 2.2 Commits

Ao desenvolver sua tarefa, crie pequenos commits, com intuito único e com um histórico coerente

Commits devem seguir o formato `upper([ACTION_TYPE]): [Commit Action Message]`

A mensagem de commit deve ser uma ação, por exemplo, se você adiciona uma alteração na for dos botões, seu commit teria uma mensagem parecida com 

`ENH: add new button colors`.

### 2.3 Branches

Branches devem conter uma modificação completa, exemplo, caso você queira criar uma nova feature a branch deve conter uma versão estável do app com testes atualizados ao final do seu trabalho.

As branchs devem serguir o seguinte formato

`[ACTION_TYPE]/add-my-awesome-feature`

Toda branch tarefa deve ter como base a nossa branch principal `devel` e no fim do desenvolvimento, deve ser feito um **Merge Request** de volta.

Podem existir fluxos de merge entre `feature_branches` oque é normal.

---

## 3 Crie um Merge Request

Para enviar sua tarefa para a branch de desenvolvimento, utilizaremos o **Merge Requestes (MR)** no gitlab.

Esse MR deve contar algumas informações importantes, sendo elas:

- Título resumido
- Descrição com os seguintes dados:
  - mencionando escolhas de desenvolvimento e premissas
  - observações consideradas importantes
  - referências

Para um **MR** ser aprovado é necessário o Review e pelo menos o joinha de algum **main approver**, pergunte a equipe quem são eles!

---

## 4 CI pipeline

Quando criamos uma MR nossa pipeline de CI ativa alguns jobs. Esses jobs estão relacionados a algumas etapas, sendo elas:

- `quality_gate`: Valida testes e verifica se o código segue os padrões de lint definido.
- `build`: Gera um artefato com a versão de produção do app estático.
- `deploy`: Etapa de publicação da nova versão.

---

## 5 Principais comandos e fluxos

```bash
# Trocar branch atual
git pull origin master # Sempre se lembre de atualizar a branch que você quer utilizar como base
git checkout -b actionType/branch-name # Cria a branch actionType/branch-name a partir da branch de origem e a coloca como branch atual 
git checkout 

# Fluxo para criar um commit:
git add . # Adicionar todas as mudanças abaixo de . ao staged local 
git add dirName # Adicionar mudanças abaixo de dirName ao staged local
git add dirName/fileName # Adicionar mudanças do file fileName ao staged local

git commit -m "Commit messege" # Concretiza as mudanças selecionadas como um novo commit na história da branch local
git push origin actionType/branch-name # Cria ou atualiza a branch no repositório remoto
```
