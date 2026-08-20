import type { FC } from 'react';
import css from './ErrorMessage.module.css';

interface ErrorMessageProps {
  message: string;
}

const ErrorMessage: FC<ErrorMessageProps> = ({ message }) => {
  return (
    <p className={css.error} role="alert">
      {message}
    </p>
  );
};

export default ErrorMessage;
