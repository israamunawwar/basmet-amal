import { useEffect, useRef, type ReactNode } from 'react';
import { Icon } from './Icon';

let locks = 0;
export const lockScroll = (on: boolean) => {
  locks += on ? 1 : -1;
  document.documentElement.style.overflow = locks > 0 ? 'hidden' : '';
};

interface Props {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  size?: 'md' | 'xl';
  children: ReactNode;
}

/** Accessible modal built on the native <dialog>: focus trap, Esc to close and inert background come for free. */
export function Modal({ open, onClose, title, eyebrow, size = 'md', children }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const d = ref.current; if (!d) return;
    if (open && !d.open) { d.showModal(); lockScroll(true); }
    if (!open && d.open) { d.close(); lockScroll(false); }
  }, [open]);
  useEffect(() => () => { if (ref.current?.open) lockScroll(false); }, []);

  return (
    <dialog
      ref={ref}
      className={`modal modal--${size}`}
      aria-labelledby="modal-title"
      onCancel={e => { e.preventDefault(); onClose(); }}
      onMouseDown={e => { if (e.target === ref.current) onClose(); }}
    >
      {open && (
        <div className="modal__sheet">
          <header className="modal__head">
            <div>
              {eyebrow && <div className="eyebrow">{eyebrow}</div>}
              <h2 id="modal-title">{title}</h2>
            </div>
            <button className="icon-btn" onClick={onClose} aria-label="إغلاق"><Icon name="close" /></button>
          </header>
          <div className="modal__body">{children}</div>
        </div>
      )}
    </dialog>
  );
}
