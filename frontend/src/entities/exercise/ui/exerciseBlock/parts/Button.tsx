import { ConfirmIcon, DeleteButton, EditIcon, LinkButton } from '@/shared/ui'

const Button = ({
  blockState,
  setBlockState,
  setExerciseConfirmed,
  deleteExercise,
}: {
  blockState: string
  setBlockState: React.Dispatch<React.SetStateAction<'confirmed' | 'unconfirmed'>>
  setExerciseConfirmed: (confirmed: boolean) => void
  deleteExercise: () => void
}) => {
  return blockState === 'unconfirmed' ? (
    <>
      <DeleteButton ariaLabel="Delete exercise" onClick={deleteExercise} />
      <LinkButton
        onClick={() => {
          setExerciseConfirmed(true)
          setBlockState('confirmed')
        }}
      >
        <ConfirmIcon />
      </LinkButton>
    </>
  ) : (
    <LinkButton
      onClick={() => {
        setExerciseConfirmed(false)
        setBlockState('unconfirmed')
      }}
      ariaLabel="Edit set"
    >
      <EditIcon />
    </LinkButton>
  )
}

export default Button
