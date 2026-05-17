import React from 'react';
import styles from './Chip.module.css';

type ChipVariant = 'filled' | 'outlined';
type ChipColor = 'default' | 'primary' | 'success' | 'error';

interface ChipProps {
  label: string;
  variant?: ChipVariant;
  color?: ChipColor;
  onDelete?: () => void;
  onClick?: () => void;
  icon?: React.ReactNode;
}

export const Chip: React.FC<ChipProps> = ({
  label,
  variant = 'filled',
  color = 'default',
  onDelete,
  onClick,
  icon,
}) => {
  return (
    <div
      className={[styles.chip, styles[variant], styles[color], onClick ? styles.clickable : '']
        .filter(Boolean)
        .join(' ')}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
    >
      {icon && <span className={styles.icon}>{icon}</span>}
      <span className={styles.label}>{label}</span>
      {onDelete && (
        <button
          className={styles.deleteBtn}
          onClick={(e) => { e.stopPropagation(); onDelete(); }}
          aria-label="Удалить"
        >
          ✕
        </button>
      )}
    </div>
  );
};
