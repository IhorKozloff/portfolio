import type { ComponentPropsWithoutRef } from 'react'

const variantClasses = {
  primary: 'border-transparent bg-primary bg-aurora text-background not-disabled:hover:brightness-110 forced-colors:border-[ButtonText]',
  secondary: 'border-border bg-elevated-surface text-text-primary not-disabled:hover:border-accent-light',
}

type ButtonStyleProps = {
  variant?: keyof typeof variantClasses
  size?: 'default' | 'compact'
}

const sizeClasses = {
  default: 'min-h-11 gap-2 px-4 py-2 wrap-anywhere text-sm',
  compact: 'min-h-10 shrink-0 gap-0.75 px-0.75 py-1 whitespace-nowrap text-sm @min-[288px]:gap-1 @min-[288px]:px-2 @min-[336px]:gap-1.5 @min-[336px]:px-3',
}

type ButtonProps = ButtonStyleProps & (
  | (ComponentPropsWithoutRef<'button'> & { href?: never })
  | (ComponentPropsWithoutRef<'a'> & { href: string })
)

export function Button({ variant = 'primary', size = 'default', className = '', ...props }: ButtonProps) {
  const classes = `inline-flex max-w-full items-center justify-center rounded-lg border text-center font-semibold motion-safe:transition-[border-color,filter] disabled:cursor-not-allowed disabled:saturate-75 ${sizeClasses[size]} ${variantClasses[variant]} ${className}`

  if (typeof props.href === 'string') {
    return <a className={classes} {...props} />
  }

  return <button className={classes} type="button" {...props} />
}
