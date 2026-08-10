import aCerftPng from "@/assets/cerft.png";
import aComp1Jpg from "@/assets/comp-1.jpg";
import aComp2Jpg from "@/assets/comp-2.jpg";
import aComp3Jpg from "@/assets/comp-3.jpg";
import aComp4Jpg from "@/assets/comp-4.jpg";
import aComp5Jpg from "@/assets/comp-5.jpg";
import aComp6Jpg from "@/assets/comp-6.jpg";
import aF1AfterJpg from "@/assets/f1-after.jpg";
import aF1BeforeJpg from "@/assets/f1-before.jpg";
import aF2AfterJpg from "@/assets/f2-after.jpg";
import aF2BeforeJpg from "@/assets/f2-before.jpg";
import aF3AfterJpg from "@/assets/f3-after.jpg";
import aF3BeforeJpg from "@/assets/f3-before.jpg";
import aFounderJpg from "@/assets/founder.jpg";
import aGym1Jpg from "@/assets/gym-1.jpg";
import aGym10Jpg from "@/assets/gym-10.jpg";
import aGym11Jpg from "@/assets/gym-11.jpg";
import aGym12Jpg from "@/assets/gym-12.jpg";
import aGym2Jpg from "@/assets/gym-2.jpg";
import aGym3Jpg from "@/assets/gym-3.jpg";
import aGym4Jpg from "@/assets/gym-4.jpg";
import aGym5Jpg from "@/assets/gym-5.jpg";
import aGym6Jpg from "@/assets/gym-6.jpg";
import aGym7Jpg from "@/assets/gym-7.jpg";
import aGym8Jpg from "@/assets/gym-8.jpg";
import aGym9Jpg from "@/assets/gym-9.jpg";
import aHeroJpg from "@/assets/hero.jpg";
import aLogoWhitePng from "@/assets/logo-white.png";
import aLogoPng from "@/assets/logo.png";
import aM1AfterJpg from "@/assets/m1-after.jpg";
import aM1BeforeJpg from "@/assets/m1-before.jpg";
import aM2AfterJpg from "@/assets/m2-after.jpg";
import aM2BeforeJpg from "@/assets/m2-before.jpg";
import aM3AfterJpg from "@/assets/m3-after.jpg";
import aM3BeforeJpg from "@/assets/m3-before.jpg";
import aM4AfterJpg from "@/assets/m4-after.jpg";
import aM4BeforeJpg from "@/assets/m4-before.jpg";
import aM5AfterJpg from "@/assets/m5-after.jpg";
import aM5BeforeJpg from "@/assets/m5-before.jpg";
import aO1AfterJpg from "@/assets/o1-after.jpg";
import aO1BeforeJpg from "@/assets/o1-before.jpg";
import aO2AfterJpg from "@/assets/o2-after.jpg";
import aO2BeforeJpg from "@/assets/o2-before.jpg";
import aRopeJpg from "@/assets/rope.jpg";
import aTrainerBhuvanaJpg from "@/assets/trainer-bhuvana.jpg";
import aTrainerDhanushJpg from "@/assets/trainer-dhanush.jpg";
import aTrainerSakthiJpg from "@/assets/trainer-sakthi.jpg";
import aTrainerVijayJpg from "@/assets/trainer-vijay.jpg";
import aWelcomeJpg from "@/assets/welcome.jpg";

export const media = {
  "cerft": aCerftPng,
  "comp-1": aComp1Jpg,
  "comp-2": aComp2Jpg,
  "comp-3": aComp3Jpg,
  "comp-4": aComp4Jpg,
  "comp-5": aComp5Jpg,
  "comp-6": aComp6Jpg,
  "f1-after": aF1AfterJpg,
  "f1-before": aF1BeforeJpg,
  "f2-after": aF2AfterJpg,
  "f2-before": aF2BeforeJpg,
  "f3-after": aF3AfterJpg,
  "f3-before": aF3BeforeJpg,
  "founder": aFounderJpg,
  "gym-1": aGym1Jpg,
  "gym-10": aGym10Jpg,
  "gym-11": aGym11Jpg,
  "gym-12": aGym12Jpg,
  "gym-2": aGym2Jpg,
  "gym-3": aGym3Jpg,
  "gym-4": aGym4Jpg,
  "gym-5": aGym5Jpg,
  "gym-6": aGym6Jpg,
  "gym-7": aGym7Jpg,
  "gym-8": aGym8Jpg,
  "gym-9": aGym9Jpg,
  "hero": aHeroJpg,
  "logo-white": aLogoWhitePng,
  "logo": aLogoPng,
  "m1-after": aM1AfterJpg,
  "m1-before": aM1BeforeJpg,
  "m2-after": aM2AfterJpg,
  "m2-before": aM2BeforeJpg,
  "m3-after": aM3AfterJpg,
  "m3-before": aM3BeforeJpg,
  "m4-after": aM4AfterJpg,
  "m4-before": aM4BeforeJpg,
  "m5-after": aM5AfterJpg,
  "m5-before": aM5BeforeJpg,
  "o1-after": aO1AfterJpg,
  "o1-before": aO1BeforeJpg,
  "o2-after": aO2AfterJpg,
  "o2-before": aO2BeforeJpg,
  "rope": aRopeJpg,
  "trainer-bhuvana": aTrainerBhuvanaJpg,
  "trainer-dhanush": aTrainerDhanushJpg,
  "trainer-sakthi": aTrainerSakthiJpg,
  "trainer-vijay": aTrainerVijayJpg,
  "welcome": aWelcomeJpg,
} as const;

export type MediaKey = keyof typeof media;
