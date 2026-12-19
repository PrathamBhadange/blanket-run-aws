import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { X } from 'lucide-react';
import { Button } from './Button';

function ModalContent({ isOpen, onClose, title, children, size = 'md', showClose = true }) {
  const contentRef = useRef(null);
  const previousActive = useRef(null);
  const scrollbarWidthRef = useRef(0);

  useEffect(() => {
    const scrollDiv = document.createElement('div');
    scrollDiv.style.cssText = 'width: 100px; height: 100px; overflow: scroll; position: absolute; top: -9999px;';
    document.body.appendChild(scrollDiv);
    scrollbarWidthRef.current = scrollDiv.offsetWidth - scrollDiv.clientWidth;
    document.body.removeChild(scrollDiv);
  }, []);

  useEffect(() => {
    if (isOpen) {
      previousActive.current = document.activeElement;
      
      const body = document.body;
      const hasScrollbar = window.innerWidth > document.documentElement.clientWidth;
      if (hasScrollbar && scrollbarWidthRef.current > 0) {
        body.style.paddingRight = `${scrollbarWidthRef.current}px`;
      }
      body.style.overflow = 'hidden';
      
      contentRef.current?.focus();
      
      const handleKeyDown = (e) => {
        if (e.key === 'Escape') onClose();
        if (e.key === 'Tab') {
          const focusable = contentRef.current?.querySelectorAll(
            'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
          );
          if (!focusable?.length) return;
          const first = focusable[0];
          const last = focusable[focusable.length - 1];
          if (e.shiftKey && document.activeElement === first) {
            e.preventDefault(); last.focus();
          } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault(); first.focus();
          }
        }
      };
      document.addEventListener('keydown', handleKeyDown);
      return () => {
        body.style.overflow = '';
        body.style.paddingRight = '';
        document.removeEventListener('keydown', handleKeyDown);
        previousActive.current?.focus();
      };
    }
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const sizes = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-2xl',
    xl: 'max-w-4xl',
  };

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby={title ? 'modal-title' : undefined}
      style={{ top: 0, left: 0, right: 0, bottom: 0 }}
    >
      <div
        ref={contentRef}
        tabIndex={-1}
        className={`${sizes[size]} w-full bg-card rounded-2xl border border-border shadow-xl animate-scale-in overflow-hidden`}
        onClick={e => e.stopPropagation()}
      >
        {(title || showClose) && (
          <div className="flex items-center justify-between px-6 py-4 border-b border-border">
            {title && <h2 id="modal-title" className="text-lg font-semibold text-textPrimary">{title}</h2>}
            {showClose && (
              <Button variant="ghost" size="icon" onClick={onClose} aria-label="Close modal">
                <X className="h-5 w-5" />
              </Button>
            )}
          </div>
        )}
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

export function Modal({ isOpen, onClose, title, children, size = 'md', showClose = true }) {
  if (!isOpen) return null;
  const root = document.getElementById('modal-root') || document.body;
  return createPortal(
    <ModalContent isOpen={isOpen} onClose={onClose} title={title} children={children} size={size} showClose={showClose} />,
    root
  );
}