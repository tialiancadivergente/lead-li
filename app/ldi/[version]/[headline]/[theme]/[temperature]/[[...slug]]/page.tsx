"use client";

import { useParams } from "next/navigation";
import SplashScreenOro from "@/app/components/SplashScreen/SplashScreenOro";
import Formv9 from "@/app/ldi/[version]/v9";


export default function Home() {
  const { version } = useParams();  

  if (version === "v9") {
    return (
      <SplashScreenOro>
        <Formv9 />
      </SplashScreenOro>
    )
  }

  return (
    <SplashScreenOro>
      <Formv9 />
    </SplashScreenOro>
  );
}
