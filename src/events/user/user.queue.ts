import { eventBus } from "../eventBus";

interface QueueMessage {
  type: string;
  payload: any;
}

class FakeQueue {
  private messages: QueueMessage[] = [];
  //private maxItems = 5; // máximo de mensagens na fila

  enqueue(message: QueueMessage) {
    //if (this.messages.length >= this.maxItems) {
      //console.log("⚠️ Fila cheia, descartando mensagem:", message.payload);
      //return;
    //}

    console.log("📥 Mensagem enfileirada:", message.type);
    this.messages.push(message);

    // processa a fila de forma assíncrona
    setTimeout(() => this.process(), 1000);
  }

  private process() {
    const message = this.messages.shift();
    if (!message) return;

    console.log("🚚 Processando mensagem da fila:", message.type);
    eventBus.emit(`${message.type}.processed`, message.payload);
  }
}

export const fakeQueue = new FakeQueue();


/*
import { eventBus } from "../eventBus";

interface QueueMessage {
  type: string;
  payload: any;
}

class ParallelQueueManager {
  private globalQueue: QueueMessage[] = [];
  private batchSize = 5;

  enqueue(message: QueueMessage) {
    this.globalQueue.push(message);
    console.log(`📥 Nova mensagem enfileirada. Tamanho atual da fila global: ${this.globalQueue.length}`);

    this.processBatches();
  }

  private processBatches() {
    // Enquanto houver mais de batchSize itens, cria um batch e processa em paralelo
    while (this.globalQueue.length >= this.batchSize) {
      const batch = this.globalQueue.splice(0, this.batchSize);
      this.processBatch(batch);
    }

    // Se sobrar menos que batchSize, processa também (opcional)
    if (this.globalQueue.length > 0 && this.globalQueue.length < this.batchSize) {
      const batch = this.globalQueue.splice(0, this.globalQueue.length);
      this.processBatch(batch);
    }
  }

  private async processBatch(batch: QueueMessage[]) {
    const batchId = Math.floor(Math.random() * 1000); // id único para logs
    const batchNames = batch.map(msg => msg.payload.name).join(", ");
    console.log(`🚚 Iniciando batch ${batchId} com ${batch.length} usuário(s): [${batchNames}]`);

    // Processamento paralelo dos itens do batch
    await Promise.all(
      batch.map(msg => this.simulateProcessing(msg, batchId))
    );

    console.log(`✅ Batch ${batchId} finalizado: [${batchNames}]`);
  }

  private simulateProcessing(msg: QueueMessage, batchId: number) {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        console.log(`✅ Batch ${batchId}: usuário processado: ${msg.payload.name}`);
        eventBus.emit(`${msg.type}.processed`, msg.payload);
        resolve();
      }, 1000 + Math.random() * 500); // delay aleatório para simular paralelismo
    });
  }

  getSize() {
    return this.globalQueue.length;
  }
}

export const parallelQueueManager = new ParallelQueueManager();
*/

// Versão anterior - fila simples sequencial

/*
import { eventBus } from "../eventBus";

interface QueueMessage {
  type: string;
  payload: any;
}

class FakeQueue {
  private messages: QueueMessage[] = [];
  private processing = false;
  private batchSize = 5; // processa 5 mensagens por vez

  enqueue(message: QueueMessage) {
    this.messages.push(message);
    // Mostra apenas tamanho da fila, sem repetir dados
    console.log(`📥 Nova mensagem enfileirada. Tamanho atual da fila: ${this.messages.length}`);
    
    this.processQueue();
  }

  private async processQueue() {
    if (this.processing) return;
    this.processing = true;

    while (this.messages.length > 0) {
      const batch = this.messages.splice(0, this.batchSize);

      // Agrupa os nomes para log
      const batchNames = batch.map(msg => msg.payload.name).join(", ");
      console.log(`🚚 Processando ${batch.length} usuário(s) da fila: [${batchNames}]. Restante na fila: ${this.messages.length}`);

      // Processa o batch sequencialmente (cada usuário 1s)
      for (const msg of batch) {
        await this.simulateProcessing(msg);
      }
    }

    this.processing = false;
  }

  private simulateProcessing(msg: QueueMessage) {
    return new Promise<void>((resolve) => {
      setTimeout(() => {
        console.log(`✅ Evento processado: ${msg.payload.name}`);
        eventBus.emit(`${msg.type}.processed`, msg.payload);
        resolve();
      }, 1000); // delay simulado
    });
  }

  getSize() {
    return this.messages.length;
  }
}

export const fakeQueue = new FakeQueue();
*/