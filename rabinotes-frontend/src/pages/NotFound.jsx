import '../App.css';

export default function NotFound() {
  return (
    <div className="page not-found">
      <h1>404 😕</h1>
      <p>Oops ! Cette page n'existe pas.</p>
      <a href="/" className="btn">Retour à l'accueil</a>
    </div>
  );
}