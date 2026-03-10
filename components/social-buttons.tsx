
"use client"
import { GithubLogoIcon, LinkedinLogoIcon } from "@phosphor-icons/react"

export default function SocialButtons() {
  return (

    <div className="flex justify-around mt-4 gap-16" >
      <a href="https://linkedin.com/in/mfowlerrr" rel="noopener noreferrer">
        <LinkedinLogoIcon size={24} />
      </a>
      <a href="https://github.com/mfowlerrr" rel="noopener noreferrer">
        <GithubLogoIcon size={24} />
      </a>
    </div>
  )

}
