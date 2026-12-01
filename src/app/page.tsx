import { BallStage } from "@/components/BallStage";
import { Classes } from "@/components/Classes";
import { DayUse } from "@/components/DayUse";
import { Events } from "@/components/Events";
import { Footer } from "@/components/Footer";
import { Header } from "@/components/Header";
import { Kids } from "@/components/Kids";
import { Kitchen } from "@/components/Kitchen";
import { MobileCta } from "@/components/MobileCta";
import { Restaurant } from "@/components/Restaurant";
import { Portions } from "@/components/Portions";
import { Reveals } from "@/components/Reveals";
import { Sports } from "@/components/Sports";
import { Visit } from "@/components/Visit";

export default function HomePage() {
  return (
    <>
      <Header />
      <main>
        <BallStage />
        <Sports />
        <DayUse />
        <Classes />
        <Kids />
        <Kitchen />
        <Restaurant />
        <Portions />
        <Events />
        <Visit />
      </main>
      <Footer />
      <MobileCta />
      <Reveals />
    </>
  );
}
