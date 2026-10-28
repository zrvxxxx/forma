import { ConfirmIcon, DeleteButton, EditIcon, LinkButton } from '@/shared/ui'

const Button = ({
  blockState,
  setBlockState,
  deleteExercise,
}: {
  blockState: string
  setBlockState: React.Dispatch<React.SetStateAction<'confirmed' | 'unconfirmed'>>
  deleteExercise: () => void
}) => {
  return blockState === 'unconfirmed' ? (
    <>
      <DeleteButton ariaLabel="Delete exercise" onClick={deleteExercise} />
      <LinkButton onClick={() => setBlockState('confirmed')}>
        <ConfirmIcon />
      </LinkButton>
    </>
  ) : (
    <LinkButton onClick={() => setBlockState('unconfirmed')} ariaLabel="Edit set">
      <EditIcon />
    </LinkButton>
  )
}

export default Button
