"use client"
import SocialButtons from "@/components/social-buttons"
import { Button } from "@/components/ui/button"
import { GithubLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react"
import Link from "next/link"

export default function Page() {
  return (
    <div className="flex min-h-svh p-6 justify-center items-center">
      <div className="flex flex-col items-center">
        <h1 className="text-3xl font-bold">Matt<span className="text-gray-700 font-light">hew</span> Fowler</h1>
        <h1 className="text-xl">Graduate Engineer</h1>
        <div className="flex justify-around mt-4" >
          <Link href={"/about"}>
            <Button variant={"ghost"} className="text-sm">About Me!</Button>
          </Link>
          <Link href={"/projects"}>
            <Button variant={"ghost"} className="text-sm">Projects!</Button>
          </Link>
        </div>
        <SocialButtons />

      </div>
    </div>
  )
}
