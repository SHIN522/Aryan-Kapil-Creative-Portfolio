import { Metadata } from "next";
import Showreel from "../../components/Showreel";

export const metadata: Metadata = {
  title: "Showreel & Cinematic Archives — Aryan Kapil",
  description:
    "Interactive 3D Sony PSP console player featuring directorial showreels, Kalakriti 4.0 award-winning films, and visual design archives.",
};

export default function ShowreelPage() {
  return <Showreel />;
}
