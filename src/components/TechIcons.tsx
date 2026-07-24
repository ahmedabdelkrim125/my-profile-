interface IconProps { className?: string }

export function FlutterLogo({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 256 317" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid">
      <path d="M157.65 0H248.5L97.34 151.16 6.5 60.33z" fill="#54C5F8"/>
      <path d="M157.65 155.16H248.5L148.83 254.83l-45.67-45.66z" fill="#54C5F8"/>
      <path d="M103.16 209.17l45.67 45.66-45.67 45.67-45.67-45.67z" fill="#01579B"/>
      <path d="M57.49 254.83l45.67 45.67H12.82l-6.32-6.32z" fill="#29B6F6" opacity=".8"/>
      <path d="M103.16 209.17l45.67 45.66H103.16l-45.67-45.66z" fill="#29B6F6"/>
    </svg>
  );
}

export function DartLogo({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg">
      <path d="M58.67 203.33L43 158 128 43l85 115-15.67 45.33H58.67z" fill="#01579B"/>
      <path d="M43 158L0 201l57 55 16-13L43 158z" fill="#40C4FF"/>
      <path d="M213 158l43 43-57 55-16-13 30-85z" fill="#40C4FF"/>
      <path d="M128 0L57 71l16 28L128 43l55-28L170 0z" fill="#40C4FF"/>
      <path d="M0 201l57 55h142l57-55-43-43H43z" fill="#29B6F6"/>
    </svg>
  );
}

export function FirebaseLogo({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 256 351" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid">
      <path d="M1.253 280.732l1.605-3.131 99.353-188.518 1.633-3.088-63.761-120.704C37.336-44.994 0 51.227 0 51.227L1.253 280.732z" fill="#FFA000"/>
      <path d="M134.417 148.974l32.039-61.007-32.039-57.7-66.077 125.334 66.077-6.627z" fill="#F57F17"/>
      <path d="M0 51.227l1.253 229.505 100.358-188.518L0 51.227z" fill="#FFA000"/>
      <path d="M166.456 87.967L134.417 149l22.034 131.732L256 235.155 166.456 87.967z" fill="#FFCA28"/>
      <path d="M256 235.155L166.456 87.967l-32.039 61.007 22.034 131.758L256 235.155zM101.611 92.214L35.534 215.471l66.077 65.261 22.034-131.732-22.034-56.786z" fill="#FFC400"/>
      <path d="M256 280.732L101.611 92.214l22.034 188.518L256 350.33l.089-.089L256 280.732z" fill="#FFCA28"/>
      <path d="M101.611 280.732L256 350.33 123.645 280.732H101.611z" fill="#FFA000"/>
    </svg>
  );
}

export function GitLogo({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 92 92" xmlns="http://www.w3.org/2000/svg">
      <path fill="#F05133" d="M90.156 41.965L50.036 1.848a5.918 5.918 0 00-8.372 0l-8.328 8.33 10.566 10.566a7.03 7.03 0 017.23 1.684 7.043 7.043 0 011.673 7.266l10.184 10.184a7.031 7.031 0 017.268 1.672 7.043 7.043 0 01-7.043 11.859 7.043 7.043 0 01-1.503-11.494l-9.5-9.5v24.99a7.034 7.034 0 011.842 1.214 7.043 7.043 0 01-9.96 9.96 7.043 7.043 0 011.894-11.416V30.511a7.034 7.034 0 01-3.815-9.239L33.42 10.648 1.848 42.233a5.918 5.918 0 000 8.37l40.12 40.118a5.917 5.917 0 008.37 0l39.818-39.818a5.917 5.917 0 000-8.938z"/>
    </svg>
  );
}

export function FigmaLogo({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg className={className} viewBox="0 0 38 57" xmlns="http://www.w3.org/2000/svg">
      <path d="M19 28.5a9.5 9.5 0 1119 0 9.5 9.5 0 01-19 0z" fill="#1ABCFE"/>
      <path d="M0 47.5A9.5 9.5 0 019.5 38H19v9.5a9.5 9.5 0 01-19 0z" fill="#0ACF83"/>
      <path d="M19 0v19h9.5a9.5 9.5 0 000-19H19z" fill="#FF7262"/>
      <path d="M0 9.5A9.5 9.5 0 009.5 19H19V0H9.5A9.5 9.5 0 000 9.5z" fill="#F24E1E"/>
      <path d="M0 28.5A9.5 9.5 0 009.5 38H19V19H9.5A9.5 9.5 0 000 28.5z" fill="#A259FF"/>
    </svg>
  );
}
