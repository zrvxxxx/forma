export interface RestTimeAddModalProps {
  minutes: string
  seconds: string
  setIsModalActive: () => void
  ref: RefObject<HTMLInputElement | null>
}
