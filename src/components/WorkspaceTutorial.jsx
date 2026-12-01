import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import { CircleHelp, X } from 'lucide-react';

const offeredPages = new Set();

function shouldOfferTutorial(pageId) {
  if (offeredPages.has(pageId)) return false;
  offeredPages.add(pageId);

  try {
    const key = `chronomind:tutorial-offered:${pageId}`;
    if (localStorage.getItem(key)) return false;
    localStorage.setItem(key, '1');
  } catch {
    // The in-memory record still prevents repeat prompts during this visit.
  }

  return true;
}

function positionTour(target, spotlight, panel, makeRoom = false) {
  const margin = 12;
  const padding = 5;
  const gap = 12;
  const { clientWidth: width, clientHeight: height } = document.documentElement;
  const rect = target.getBoundingClientRect();
  const left = Math.max(0, rect.left - padding);
  const top = Math.max(0, rect.top - padding);
  const right = Math.min(width, rect.right + padding);
  const bottom = Math.min(height, rect.bottom + padding);

  const panelWidth = panel.offsetWidth;
  const panelHeight = panel.firstElementChild.offsetHeight + 2;
  const above = top - gap - margin;
  const below = height - bottom - gap - margin;
  const fitsRight = width - right >= panelWidth + gap + margin;
  const fitsLeft = left >= panelWidth + gap + margin;

  if (makeRoom && !fitsRight && !fitsLeft && Math.max(above, below) < panelHeight) {
    const scrollUp = Math.min(panelHeight - above, window.scrollY);
    const remainingScroll = Math.max(0, document.documentElement.scrollHeight - height - window.scrollY);
    const topClearance = document.querySelector('.chronomind-root header')?.getBoundingClientRect().bottom ?? 0;
    const scrollDown = Math.min(panelHeight - below, remainingScroll, Math.max(0, top - topClearance - gap));
    const delta = above + scrollUp >= below + scrollDown ? -scrollUp : scrollDown;
    if (Math.abs(delta) >= 1) {
      window.scrollBy({ top: delta, behavior: 'instant' });
      positionTour(target, spotlight, panel);
      return;
    }
  }

  Object.assign(spotlight.style, {
    left: `${left}px`, top: `${top}px`, width: `${Math.max(0, right - left)}px`, height: `${Math.max(0, bottom - top)}px`,
    visibility: 'visible',
  });

  const align = (value, size, limit) => Math.max(margin, Math.min(value, limit - size - margin));
  let x = align(left, panelWidth, width);
  let y;
  let maxHeight = height - 2 * margin;

  if (fitsRight || fitsLeft) {
    x = fitsRight ? right + gap : left - gap - panelWidth;
    y = align(top, panelHeight, height);
  } else if (panelHeight <= below || below >= above) {
    y = bottom + gap;
    maxHeight = below;
  } else {
    maxHeight = above;
    y = top - gap - Math.min(panelHeight, maxHeight);
  }

  Object.assign(panel.style, { left: `${x}px`, top: `${y}px`, maxHeight: `${Math.max(1, maxHeight)}px`, visibility: 'visible' });
}

export default function WorkspaceTutorial({ tab, headingRef, toolsRef }) {
  const dialog = useRef(null);
  const panel = useRef(null);
  const spotlight = useRef(null);
  const title = useRef(null);
  const decline = useRef(null);
  const automatic = useRef(false);
  const startScroll = useRef(null);
  const titleId = useId();
  const descriptionId = useId();
  const [step, setStep] = useState(null);
  const currentTool = tab.tools[step];
  const StepIcon = currentTool?.icon ?? CircleHelp;
  const isLastStep = step === tab.tools.length - 1;

  useEffect(() => {
    if (!shouldOfferTutorial(tab.id)) return;
    automatic.current = true;
    dialog.current.showModal();
    decline.current?.focus();
  }, [tab.id]);

  const currentToolId = currentTool?.id;

  useLayoutEffect(() => {
    if (!currentToolId) return;
    const target = toolsRef.current?.querySelector(`[data-tutorial-tool="${currentToolId}"]`);
    if (!target) return;

    const bounds = target.getBoundingClientRect();
    const headerBottom = document.querySelector('.chronomind-root header')?.getBoundingClientRect().bottom ?? 0;
    if (bounds.top < headerBottom + 8 || bounds.bottom > window.innerHeight - 12) {
      target.scrollIntoView({ block: 'center', behavior: 'instant' });
    }

    const update = () => positionTour(target, spotlight.current, panel.current);
    const resize = () => positionTour(target, spotlight.current, panel.current, true);
    resize();
    title.current?.focus({ preventScroll: true });

    const observer = new ResizeObserver(update);
    observer.observe(target);
    observer.observe(panel.current.firstElementChild);
    window.addEventListener('resize', resize);
    window.addEventListener('scroll', update, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', update);
    };
  }, [currentToolId, toolsRef]);

  return (
    <>
      <button
        type="button"
        className="tool-help workspace-tutorial-trigger"
        aria-label={`Hướng dẫn trang ${tab.label}`}
        aria-haspopup="dialog"
        onClick={() => {
          dialog.current.showModal();
          decline.current?.focus();
        }}
      >
        <CircleHelp size={19} aria-hidden="true" />
        <span>Hướng dẫn trang</span>
      </button>
      <dialog
        ref={dialog}
        className={`tool-dialog${currentTool ? ' tool-dialog-anchored' : ''}`}
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        onClose={() => {
          setStep(null);
          if (startScroll.current !== null) {
            const scroll = startScroll.current;
            startScroll.current = null;
            requestAnimationFrame(() => {
              if (dialog.current && !dialog.current.open) window.scrollTo({ top: scroll, behavior: 'instant' });
            });
          }
          if (automatic.current) {
            automatic.current = false;
            headingRef.current?.focus({ preventScroll: true });
          }
        }}
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current.close();
        }}
      >
        {currentTool && <div ref={spotlight} className="tour-spotlight" aria-hidden="true" />}
        <div ref={panel} className="tour-panel" key={currentTool ? 'step' : 'invite'}>
          <div className="tool-dialog-content">
            <div className="mb-4 flex items-center justify-between gap-3">
              <div className="flex items-center gap-3">
                <span className="tool-icon"><StepIcon size={23} aria-hidden="true" /></span>
                {currentTool && <p className="text-sm font-semibold">Bước {step + 1} / {tab.tools.length}</p>}
              </div>
              <button type="button" className="tool-help" aria-label="Đóng hướng dẫn" onClick={() => dialog.current.close()}>
                <X size={20} aria-hidden="true" />
              </button>
            </div>
            <h2 ref={title} id={titleId} tabIndex={-1} className="text-xl font-extrabold focus:outline-none">
              {currentTool ? currentTool.label : 'Bạn có muốn xem hướng dẫn cách hoạt động không?'}
            </h2>
            <p id={descriptionId} className="mt-3 leading-relaxed">
              {currentTool ? currentTool.help : tab.label}
            </p>
            {currentTool ? (
              <div className="tool-dialog-actions">
                <button
                  type="button"
                  className="tool-help tool-help-secondary"
                  disabled={step === 0}
                  onClick={() => setStep(step - 1)}
                >
                  Trở về
                </button>
                <button
                  type="button"
                  className="tool-help tool-help-primary"
                  onClick={() => {
                    if (isLastStep) dialog.current.close();
                    else setStep(step + 1);
                  }}
                >
                  {isLastStep ? 'Hoàn tất' : 'Tiếp theo'}
                </button>
              </div>
            ) : (
              <div className="tool-dialog-actions">
                <button ref={decline} type="button" className="tool-help tool-help-secondary" onClick={() => dialog.current.close()}>
                  Không
                </button>
                <button
                  type="button"
                  className="tool-help tool-help-primary"
                  onClick={() => {
                    startScroll.current = window.scrollY;
                    setStep(0);
                  }}
                >
                  Có
                </button>
              </div>
            )}
          </div>
        </div>
      </dialog>
    </>
  );
}
