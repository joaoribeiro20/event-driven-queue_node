import { fakeQueue } from "./user.queue";

export class UserProducer {
  static enqueueUserCreated(user: { id: number; name: string; email: string }) {
    fakeQueue.enqueue({
      type: "user.created",
      payload: user,
    });
  }
}


/*
import { parallelQueueManager } from "./user.queue";

export class UserProducer {
  static enqueueUserCreated(user: { id: number; name: string; email: string }) {
    parallelQueueManager.enqueue({
      type: "user.created",
      payload: user,
    });
  }
}
*/
