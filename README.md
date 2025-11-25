# paytrack

# Como rodar e visualizar o relatório

Este projeto busca usuários da API `randomuser.me`, salva no banco SQLite local e gera um arquivo de relatório com o resumo da execução.

## Pré-requisitos

- Node.js instalado (versão LTS recomendada)

## Instalação

1. Abra um terminal na pasta do projeto:
   - `..\paytrack`
2. Instale as dependências:

```bash
npm install
```

## Execução

Você pode executar de duas formas:

- Usando o script:

```bash
npm start
```

- Diretamente com Node:

```bash
node index.js
```

## Onde visualizar o relatório

- Após a execução, abra o arquivo:
  - `..\paytrack\relatorio.txt`

Ele mostra:
- `Processados`: total de usuários retornados pela API
- `Adicionados`: novos registros inseridos no banco
- `Atualizados`: registros já existentes (mesmo e-mail) que foram atualizados
- `Ignorados`: usuários menores de idade que não são processados


