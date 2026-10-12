export interface RestTimeAddModalProps {
  initialTime: string
  setTime: (time: string) => void
  setIsModalActive: React.Dispatch<
    React.SetStateAction<false | { time: string; index: number; exericseIndex?: number | null }>
  >
}
