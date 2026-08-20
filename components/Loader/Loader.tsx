import type { FC } from 'react';
import css from './Loader.module.css';

const Loader: FC = () => {
  return (
    <div className={css.loader} role="status" aria-live="polite">
      <span className={css.spinner} />
      <p className={css.text}>Loading, please wait...</p>
    </div>
  );
};

export default Loader;
