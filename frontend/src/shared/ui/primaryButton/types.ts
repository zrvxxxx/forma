export interface PrimaryButtonProps {
  type?: 'button' | 'submit'
  text: string
  width?: string
  padding?: string
  disabled?: boolean
  onClick?: () => void
}
