import { type Control, type FieldPath, type FieldValues, useWatch } from "react-hook-form";

import styles from "./Counter.module.scss";

interface CounterProps<T extends FieldValues> {
  control: Control<T>;
  name: FieldPath<T>;
}

const Counter = <T extends FieldValues>({
  control,
  name,
}: CounterProps<T>) => {
  const value = useWatch({
    control,
    name,
  }) as string | undefined;

  return (
    <span className={styles.noteCounter}>
      {`${value?.length ?? 0}/${500}`}
    </span>
  );
};

export default Counter;
