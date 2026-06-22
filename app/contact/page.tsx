export default function Contact() {
  return (
    <main style={{ maxWidth: 600, margin: "50px auto", padding: 20 }}>
      <h1>Nous contacter</h1>

      <form
        action="https://formspree.io/f/TON_ID"
        method="POST"
        style={{ display: "flex", flexDirection: "column", gap: 12 }}
      >
        <input
          type="text"
          name="name"
          placeholder="Votre nom"
          required
          style={{ padding: 10 }}
        />

        <input
          type="email"
          name="email"
          placeholder="Votre email"
          required
          style={{ padding: 10 }}
        />

        <textarea
          name="message"
          placeholder="Votre message"
          rows={6}
          required
          style={{ padding: 10 }}
        />

        <button type="submit">Envoyer</button>
      </form>
    </main>
  );
}