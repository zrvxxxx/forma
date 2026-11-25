import { useRef } from "react";

export default function useIdempotentKey() {
  const idRef = useRef<string | null>(null);

  if (idRef.current === null) {
    idRef.current = crypto.randomUUID()
  }

  return idRef.current;
}

