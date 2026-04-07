"use client" 
import ButtonDefault from "./components/atoms/Button/ButtonDefault";
import TypeDiceList from "./components/atoms/Button/TypeDiceList";
import { DiceProvider } from "./hooks/dice-context";
import DiceResult from "./components/atoms/DiceResult";

export default function Home() {
  return (
    <DiceProvider>
      <main className="min-h-screen flex items-center justify-center bg-(--purple)">
        <div className="text-center space-y-8 p-4">
          <h1 className=" text-4xl md:text-6xl font-bold text-white drop-shadow-lg">
            Rolem os Dados
          </h1>
          <p className="text-xl text-white/90 drop-shadow">
            Selecione um dado e clique em "Rolar dado"
          </p>
          <TypeDiceList />
          <ButtonDefault text="Rolar Dado" />
          <DiceResult className="flex flex-col items-center gap-2" />
        </div>
      </main>
    </DiceProvider>
  );
}
