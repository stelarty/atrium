import React from 'react';
import styles from './TextField.module.css';

interface TextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: boolean;
  startAdornment?: React.ReactNode;
  endAdornment?: React.ReactNode;
  fullWidth?: boolean;
}

export const TextField: React.FC<TextFieldProps> = ({
  label,
  helperText,
  error = false,
  startAdornment,
  endAdornment,
  fullWidth = false,
  className,
  disabled,
  id,
  ...props
}) => {
  const inputId = id ?? `input-${Math.random().toString(36).slice(2)}`;

  return (
    <div
      className={[styles.wrapper, fullWidth ? styles.fullWidth : '', className ?? '']
        .filter(Boolean)
        .join(' ')}
    >
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <div
        className={[
          styles.inputWrapper,
          error ? styles.error : '',
          disabled ? styles.disabled : '',
        ]
          .filter(Boolean)
          .join(' ')}
      >
        {startAdornment && (
          <span className={styles.adornment}>{startAdornment}</span>
        )}
        <input
          id={inputId}
          className={styles.input}
          disabled={disabled}
          {...props}
        />
        {endAdornment && (
          <span className={styles.adornment}>{endAdornment}</span>
        )}
      </div>
      {helperText && (
        <span className={[styles.helperText, error ? styles.helperError : ''].filter(Boolean).join(' ')}>
          {helperText}
        </span>
      )}
    </div>
  );
};
