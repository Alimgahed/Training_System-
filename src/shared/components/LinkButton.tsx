import { Link, type LinkProps } from 'react-router-dom';
import type { ButtonProps } from './Button';

/** Navigation has link semantics, including open-in-new-tab and keyboard behavior. */
export function LinkButton({ variant = 'primary', size = 'md', className, ...props }: LinkProps & Pick<ButtonProps, 'variant' | 'size'>) {
  return <Link className={['ui-button', `ui-button--${variant}`, `ui-button--${size}`, className].filter(Boolean).join(' ')} {...props} />;
}
