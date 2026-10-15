export interface RestTimeAddModalProps {
  initialTime: string
  setTime: (time: string) => void
  setIsModalActive: React.Dispatch<
    React.SetStateAction<
      false | { time: string; setIndex?: number | undefined; exerciseIndex: number }
    >
  >
}
