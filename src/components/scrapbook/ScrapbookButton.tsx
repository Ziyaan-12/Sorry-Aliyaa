import React from 'react'

interface ScrapbookButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost'
}

export function ScrapbookButton({
  variant = 'primary',
  className = '',
  children,
  ...props
}: ScrapbookButtonProps) {
  const styles: Record<string, string> = {
    primary:
      'bg-[#443631] text-[#FAF7F0] border border-[#443631] hover:bg-[#57453F] shadow-sm',
    secondary:
      'bg-[#FAF7F0] text-[#443631] border border-[#806B60]/45 hover:bg-[#F3E9DD]',
    ghost:
      'bg-transparent text-[#806B60] border border-transparent hover:text-[#443631] hover:bg-[#F3E9DD]/60',
  }

  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 font-sans text-sm font-medium tracking-wide transition-all duration-300 active:scale-[0.98] cursor-pointer ${styles[variant]} ${className}`}
    >
      {children}
    </button>
  )
}
