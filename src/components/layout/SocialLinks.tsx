import { FaGithub, FaLinkedinIn } from 'react-icons/fa'

export function SocialLinks() {
  return (
    <div className="social-links" aria-label="Redes sociais">
      <a href="https://www.linkedin.com" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedinIn /></a>
      <a href="https://github.com" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub /></a>
    </div>
  )
}
