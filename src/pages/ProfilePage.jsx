function ProfilePage({ user}) {
  return (
    <section>
      <h1>Meu Perfil</h1>
      <p>Bem vindo a sua jornada de desenvolvimento!</p>
      <p>E-mail: {user.email}</p>
      <p>Sua indentidade no Rear Quest esta ativa.</p>
    </section>
  );
}

export default ProfilePage;
