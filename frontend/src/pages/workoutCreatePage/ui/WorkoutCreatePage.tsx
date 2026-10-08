'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useState, useRef } from 'react'
import { useForm, Controller } from 'react-hook-form'

import Container from '@/shared/ui/container'
import Header from '@/shared/ui/header'
import WorkoutCreate from '@/widgets/workoutCreate'

const WorkoutCreatePage = () => {
  return (
    <main className="app-viewport">
      <div className="ambient-glow" aria-hidden="true" />
      <Container width="640px">
        <Header title="New Workout" />

        <WorkoutCreate />
      </Container>
    </main>
  )
}

export default WorkoutCreatePage
