import React from 'react';
import styles from './Button.module.css';

type ButtonVariant = 'contained' | 'text' | 'outlined';
type ButtonType = 'primary' | 'secondary' | 'error';
type ButtonSize = 'medium' | 'large';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  buttonType?: ButtonType;
  size?: ButtonSize;
  startIcon?: React.ReactNode;
  endIcon?: React.ReactNode;
  fullWidth?: boolean;
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'contained',
  buttonType = 'primary',
  size = 'medium',
  startIcon,
  endIcon,
  fullWidth = false,
  children,
  className,
  disabled,
  ...props
}) => {
  const classNames = [
    styles.button,
    styles[variant],
    styles[buttonType],
    styles[size],
    fullWidth ? styles.fullWidth : '',
    disabled ? styles.disabled : '',
    className ?? '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button className={classNames} disabled={disabled} {...props}>
      {startIcon && <span className={styles.icon}>{startIcon}</span>}
      <span>{children}</span>
      {endIcon && <span className={styles.icon}>{endIcon}</span>}
    </button>
  );
};
