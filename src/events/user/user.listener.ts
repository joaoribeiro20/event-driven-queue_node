import { eventBus } from "../eventBus";
import { UserProducer } from "./user.producer";
import { UserProcessor } from "./user.processor";
//import { parallelQueueManager } from "./user.queue";
import { fakeQueue } from "./user.queue";


eventBus.on("user.created", (userOrArray: any) => {
  if (Array.isArray(userOrArray)) {
    console.log(`👂 Foram solicitados ${userOrArray.length} 
      novos usuários para serem processados`);
    userOrArray.forEach(user => UserProducer.enqueueUserCreated(user));
  } else {
    UserProducer.enqueueUserCreated(userOrArray);
  }
});

eventBus.on("user.created.processed", (user) => {
  UserProcessor.handleUserCreated(user);
});
