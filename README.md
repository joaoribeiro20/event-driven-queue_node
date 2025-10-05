# Untitled

# Event-Driven Queue

Projeto exemplo demonstrando **uma fila orientada a eventos em Node.js**, utilizando **EventBus** para comunicação entre módulos, e processamento de usuários em **batches paralelos** com logs detalhados.

---

## Arquitetura

O projeto segue uma **arquitetura orientada a eventos**, onde o fluxo é:

```
User Controller -> EventBus -> Producer -> Fila/Batches -> Processor

```

- **Controller:** recebe requisições (ex: criar usuário) e emite eventos.
- **EventBus:** centraliza eventos, permitindo desacoplamento entre emissor e listener.
- **Producer:** enfileira mensagens/usuários na fila.
- **Fila:** organiza usuários em batches, processando cada batch em paralelo.
- **Processor:** consome mensagens processadas da fila, podendo salvar no DB, enviar e-mails, ou apenas logar informações.

---

## Estrutura de Pastas

### `events`

| Arquivo | Função |
| --- | --- |
| `user.listener.ts` | Ouve eventos `user.created` e envia os usuários para a fila. |
| `user.producer.ts` | Enfileira os usuários na fila através do EventBus. |
| `user.processor.ts` | Processa usuários após serem retirados da fila (`user.created.processed`). |
| `user.queue.ts` | Implementa a fila (fake ou paralela), controla batches, processa mensagens e emite eventos de `processed`. |

---

## Fluxo de Funcionamento

1. Um usuário é criado (ou vários) via rota HTTP.
2. O **EventBus** emite o evento `"user.created"`.
3. O **listener** captura o evento e envia cada usuário para a **fila** via `UserProducer`.
4. A fila organiza os usuários em **batches de tamanho fixo** (ex: 5 usuários por batch).
5. Cada batch é processado em **paralelo**:
    - Logs claros indicam o **número da fila/batch** e os usuários processados.
6. Após processar cada usuário, o **EventBus** emite `"user.created.processed"`, que é capturado pelo **UserProcessor**.

---

## Exemplo de Requisição

### Criar múltiplos usuários

```json
[
  { "name": "João", "email": "joao@teste.com" },
  { "name": "Maria", "email": "maria@teste.com" },
  { "name": "Carlos", "email": "carlos@teste.com" },
  { "name": "Ana", "email": "ana@teste.com" },
  { "name": "Luiza", "email": "luiza@teste.com" },
  { "name": "Pedro", "email": "pedro@teste.com" },
  { "name": "Paula", "email": "paula@teste.com" }
]

```

- Batch 1: João, Maria, Carlos, Ana, Luiza
- Batch 2: Pedro, Paula

---

## Logs de Saída Exemplo

```
👂 Foram solicitados 7 novos usuários para serem processados. Tamanho da fila global: 0
🚚 [Fila 1] Iniciando processamento de 5 usuários: [João, Maria, Carlos, Ana, Luiza]
🚚 [Fila 2] Iniciando processamento de 2 usuários: [Pedro, Paula]
✅ [Fila 1] Usuário processado: João
✅ [Fila 2] Usuário processado: Pedro
✅ [Fila 1] Usuário processado: Maria
✅ [Fila 2] Usuário processado: Paula
...
✅ [Fila 1] Finalizado: [João, Maria, Carlos, Ana, Luiza]
✅ [Fila 2] Finalizado: [Pedro, Paula]

```

---

## Benefícios do Modelo

- **Desacoplamento:** Controller não sabe nada sobre filas ou processadores.
- **Escalabilidade:** batches podem ser processados em paralelo.
- **Extensibilidade:** novos listeners podem ser adicionados (ex: envio de e-mail, analytics) sem alterar o core.
- **Clareza:** logs detalhados permitem acompanhar o fluxo de cada batch/fila.

---

## Observações

- Projeto é um **exemplo base**, não implementa persistência real (DB) nem integração com filas externas (SQS, RabbitMQ, etc).
- Pode ser usado como base para **simular arquitetura orientada a eventos** e testar processamento paralelo de batches.