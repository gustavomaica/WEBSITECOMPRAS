# ContábilCalc

Site estático para disponibilizar calculadoras contábeis e de gestão, com MVP de intranet para testar fluxo localmente.

## Como rodar localmente

Na pasta do projeto:

```bash
python -m http.server 4173
```

Depois abra:

```text
http://localhost:4173
```

## Funcionalidades desta versão

- Calculadoras funcionais:
  - Simples Nacional (estimativa)
  - Pró-labore x distribuição
  - Ponto de equilíbrio
  - Margem de contribuição
- Planos de assinatura (simulação local)
- Envio de planilhas (salvo em `localStorage`)
- Intranet MVP com abertura de solicitações e painel de tarefas (localStorage)

## Observação

Nesta etapa não há backend. Todos os dados são de simulação e ficam no navegador local.
