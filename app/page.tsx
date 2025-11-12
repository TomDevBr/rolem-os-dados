import ButtonDefault from "./components/atoms/Button/ButtonDefault";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-[var(--purple)]">
      <div className="text-center space-y-8 p-8">
        <h1 className="text-6xl font-bold text-white drop-shadow-lg">
          Rolem os Dados
        </h1>
        <p className="text-xl text-white/90 drop-shadow">
          Clique no botão para rolar um dado e ver o resultado
        </p>
        <ButtonDefault text="Rolar Dado" />
      </div>
    </main>
  );
}
