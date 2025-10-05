export class UserProcessor {
  static handleUserCreated(user: { id: number; name: string; email: string }) {
    console.log(`✅ Usuário finalizado: ${user.name} (id: ${user.id})`);
    // Futuramente salvar no DB, enviar e-mail, etc.
  }
}
