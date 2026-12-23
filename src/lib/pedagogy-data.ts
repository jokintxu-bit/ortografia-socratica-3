import catalogData from "@/data/catalog.json";
import interrogacionExclamacionComaData from "@/data/modules/interrogacion-exclamacion-coma.json";
import mayusculasYPuntoData from "@/data/modules/mayusculas-y-punto.json";
import mpMbBrBlData from "@/data/modules/mp-mb-br-bl.json";
import primerasReglasHBvJData from "@/data/modules/primeras-reglas-h-bv-j.json";
import silabasYPalabrasData from "@/data/modules/silabas-y-palabras.json";
import sonidoGSuaveData from "@/data/modules/sonido-g-suave.json";
import sonidoRRRData from "@/data/modules/sonido-r-rr.json";
import sonidosCQZData from "@/data/modules/sonidos-c-q-z.json";
import type {
  ChallengeItem,
  SaberId,
  SaberModuleCatalog,
} from "@/types/pedagogy";

export const SABER_CATALOG: SaberModuleCatalog[] =
  catalogData as SaberModuleCatalog[];

const CHALLENGES_BY_MODULE: Record<SaberId, ChallengeItem[]> = {
  "mayusculas-y-punto": mayusculasYPuntoData as ChallengeItem[],
  "silabas-y-palabras": silabasYPalabrasData as ChallengeItem[],
  "sonidos-c-q-z": sonidosCQZData as ChallengeItem[],
  "sonido-g-suave": sonidoGSuaveData as ChallengeItem[],
  "sonido-r-rr": sonidoRRRData as ChallengeItem[],
  "mp-mb-br-bl": mpMbBrBlData as ChallengeItem[],
  "interrogacion-exclamacion-coma":
    interrogacionExclamacionComaData as ChallengeItem[],
  "primeras-reglas-h-bv-j": primerasReglasHBvJData as ChallengeItem[],
};

export function getModuleCatalogItem(
  moduleId: SaberId
): SaberModuleCatalog | undefined {
  return SABER_CATALOG.find((item) => item.id === moduleId);
}

export function getChallengesForModule(moduleId: SaberId): ChallengeItem[] {
  return CHALLENGES_BY_MODULE[moduleId] ?? [];
}

export function getChallengeById(
  moduleId: SaberId,
  challengeId: string
): ChallengeItem | undefined {
  return getChallengesForModule(moduleId).find((c) => c.id === challengeId);
}
