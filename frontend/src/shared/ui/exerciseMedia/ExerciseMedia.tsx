import styles from './ExerciseMedia.module.scss'

interface ExerciseMediaCopy {
  title: string
  playerLabel: string
  unsupportedText: string
}

interface ExerciseMediaProps {
  media: ExerciseMediaCopy
  videoUrl: string | null
}

const ExerciseMedia = ({ media, videoUrl }: ExerciseMediaProps) => {
  if (!videoUrl) {
    return null
  }

  return (
    <section className={styles.videoCard} aria-labelledby="exercise-video-title">
      <h2 id="exercise-video-title" className="visually-hidden">
        {media.title}
      </h2>

      <video
        className={styles.video}
        src={videoUrl}
        controls
        playsInline
        preload="metadata"
        aria-label={media.playerLabel}
      >
        {media.unsupportedText}
      </video>
    </section>
  )
}

export default ExerciseMedia
