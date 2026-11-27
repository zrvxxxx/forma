import { useTranslations } from 'next-intl'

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
  const t = useTranslations('common')

  return blockState === 'unconfirmed' ? (
    <>
      <DeleteButton ariaLabel={t('deleteExercise')} onClick={deleteExercise} />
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
      ariaLabel={t('editSet')}
    >
      <EditIcon />
    </LinkButton>
  )
}

export default Button
