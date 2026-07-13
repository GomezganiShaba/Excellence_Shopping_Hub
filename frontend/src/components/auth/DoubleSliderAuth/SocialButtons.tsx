interface SocialButtonsProps {
  onSelect?: (provider: 'google' | 'microsoft') => void
}

export function SocialButtons({ onSelect }: SocialButtonsProps) {
  return <div className="social-buttons"><button type="button" onClick={() => onSelect?.('google')}>Continue with Google</button><button type="button" onClick={() => onSelect?.('microsoft')}>Continue with Microsoft</button></div>
}
