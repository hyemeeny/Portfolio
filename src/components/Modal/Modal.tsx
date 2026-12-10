import Image from 'next/image';
import { createPortal } from 'react-dom';
import { useEffect, useRef, useState } from 'react';
import s from './Modal.module.scss';
import { useModalStore } from '@/store/modalStore';
import { IoClose } from 'react-icons/io5';
import { ReactNode } from 'react';

const FOCUSABLE_SELECTOR =
  'button:not(:disabled), a[href], input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';

const Modal = ({ children }: { children: ReactNode }) => {
  const { isOpen, project, closeModal } = useModalStore();
  const modalRef = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  // Portal의 SSR 대응
  useEffect(() => {
    setMounted(true);
  }, []);

  // 키보드 접근성
  useEffect(() => {
    if (!isOpen || !project) return;

    const modal = modalRef.current;
    if (!modal) return;

    // 모달 열릴 때 첫 번째 포커스 요소로 이동
    const focusableElements = modal.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
    focusableElements[0]?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeModal();
        return;
      }

      if (e.key === 'Tab') {
        const elements = modal.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);

        const firstElement = elements[0];
        const lastElement = elements[elements.length - 1];

        if (!firstElement || !lastElement) return;

        // Shift + Tab : 첫 요소에서 마지막 요소로 이동
        if (e.shiftKey && document.activeElement === firstElement) {
          e.preventDefault();
          lastElement.focus();
        }
        // Tab : 마지막 요소에서 첫 요소로 이동
        else if (!e.shiftKey && document.activeElement === lastElement) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, project, closeModal]);

  if (!mounted || !isOpen || !project) return null;

  return createPortal(
    <section className={s.modalWrap} onClick={closeModal} role='dialog' aria-modal='true' aria-labelledby='modal-title' aria-describedby='modal-description'>
      <div ref={modalRef} className={s.modalContent} onClick={(e) => e.stopPropagation()}>
        <button className={s.closeButton} onClick={closeModal} aria-label='모달 닫기'>
          <IoClose aria-hidden='true' />
        </button>
        <div className={s.modalBody}>
          <div>
            <div className={s.titleWrap}>
              <h2 id='modal-title' className={s.mainTitle}>
                {project.title}
              </h2>
              <p id='modal-description' className={s.description}>
                {project.description}
              </p>
            </div>
            <div className={s.imageWrap}>
              <Image src={project.image} fill alt={project.title} priority sizes='(max-width: 768px) 100vw, 800px' />
            </div>
          </div>
          {children}
        </div>
      </div>
    </section>,
    document.body,
  );
};

export default Modal;
