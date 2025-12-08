'use client';
import dynamic from "next/dynamic";
import AppLogo from "@/app/components/AppLogo";
import AppLoading from "@/app/components/AppLoading";

const AppAdsDynamic = dynamic(
  () => import("@/app/components/AppAds").then((mod) => mod.default),
  { ssr: false, loading: () => <AppLoading /> }
);

export default function About() {
  return (
    <div className="">
      <AppLogo></AppLogo>
      About Page
      <hr />
      <AppAdsDynamic></AppAdsDynamic>
    </div>
  );
}
