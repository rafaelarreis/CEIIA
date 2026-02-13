**Testes Automatizados – Cypress**



**Objetivo**

Implementar um teste automatizado utilizando Cypress para validar o comportamento do formulário de contato da aplicação.



**Cenário Automatizado**

O teste implementado cobre:

1. Acesso à página de contato.

2\. Preenchimento completo do formulário.

3\. Inserção de caractere alfabético no campo telefone.

4\. Submissão do formulário.

5\. Validação do comportamento após envio.



**Resultado Observado**

O sistema permite o envio do formulário mesmo contendo caractere inválido (alfabético) no campo telefone.

Isso indica ausência de validação adequada para esse campo.



**Melhoria Sugerida**

Recomenda-se implementar validação no campo telefone para permitir apenas caracteres numéricos.



**Decisão de Escopo**

Para esta entrega, foi priorizado:

1. Implementação de um cenário funcional completo.

2\. Clareza nas asserções.

3\. Estabilidade da execução.

4\. Identificação de melhoria funcional relevante.

5\. A suíte foi mantida enxuta intencionalmente, com foco em qualidade, legibilidade e confiabilidade.



**Como Executar**
npm install
npx cypress open

