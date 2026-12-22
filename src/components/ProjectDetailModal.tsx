import { useEffect, useRef, useState, type KeyboardEvent, type RefObject } from 'react';
import { buildProjectLink } from '../hooks/useProjectUrlSync';
import type { IndexedProject } from '../types/project';
import { ProjectThumbnail, StatusMark } from './ProjectCard';
import { RollText } from './RollText';

/** overlay 전환을 지원하는 브라우저는 close() 이후의 퇴장 애니메이션을 CSS만으로 처리합니다. */
function hasNativeExitTransition(): boolean {
  return 'overlay' in document.documentElement.style;
}

/** Firefox, Safari용: 퇴장 스타일을 먼저 재생하고 끝나면 실제로 닫습니다. */
async function closeWithAnimation(dialog: HTMLDialogElement): Promise<void> {
  if (!dialog.open || 'closing' in dialog.dataset) return;
  if (hasNativeExitTransition()) {
    dialog.close();
    return;
  }
  dialog.dataset.closing = '';
  await Promise.allSettled(dialog.getAnimations({ subtree: true }).map((animation) => animation.finished));
  dialog.close();
  delete dialog.dataset.closing;
}

/** 네이티브 <dialog>의 열기와 닫기를 상태에 맞추고, 지원이 부족한 브라우저를 보완합니다. */
export function useModalDialog(
  dialogRef: RefObject<HTMLDialogElement | null>,
  isOpen: boolean,
  onClose: () => void,
): void {
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    else if (!isOpen) void closeWithAnimation(dialog);
  }, [dialogRef, isOpen]);

  // Esc를 눌렀을 때도 폴백 브라우저에서 퇴장 애니메이션을 거치게 합니다.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || hasNativeExitTransition()) return;
    const handleCancel = (event: Event) => {
      if (!event.cancelable) return;
      event.preventDefault();
      onClose();
    };
    dialog.addEventListener('cancel', handleCancel);
    return () => dialog.removeEventListener('cancel', handleCancel);
  }, [dialogRef, onClose]);

  // closedby 속성을 지원하지 않는 브라우저용 바깥 영역 닫기.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;

    const isOutside = (event: PointerEvent) => {
      const { left, right, top, bottom } = dialog.getBoundingClientRect();
      return (
        event.target === dialog &&
        (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom)
      );
    };
    let startedOutside = false;
    const handleDown = (event: PointerEvent) => {
      startedOutside = isOutside(event);
    };
    const handleUp = (event: PointerEvent) => {
      if (startedOutside && isOutside(event)) onClose();
      startedOutside = false;
    };
    dialog.addEventListener('pointerdown', handleDown);
    dialog.addEventListener('pointerup', handleUp);
    return () => {
      dialog.removeEventListener('pointerdown', handleDown);
      dialog.removeEventListener('pointerup', handleUp);
    };
  }, [dialogRef, onClose]);
}

async function copyText(text: string, host: HTMLElement): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    // http 환경 등 Clipboard API를 쓸 수 없을 때. 모달 밖은 inert이므로 안쪽에서 선택합니다.
    const field = document.createElement('textarea');
    field.value = text;
    field.readOnly = true;
    field.style.cssText = 'position:fixed;top:0;left:0;opacity:0';
    const focused = document.activeElement;
    host.append(field);
    field.select();
    const succeeded = document.execCommand('copy');
    field.remove();
    if (focused instanceof HTMLElement) focused.focus({ preventScroll: true });
    return succeeded;
  }
}

type CopyState = { slug: string; result: 'copied' | 'failed' } | null;

interface ProjectDetailModalProps {
  project: IndexedProject | null;
  projects: IndexedProject[];
  onClose: () => void;
  onSelect: (slug: string) => void;
}

export function ProjectDetailModal({ project, projects, onClose, onSelect }: ProjectDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [copyState, setCopyState] = useState<CopyState>(null);

  // 닫히는 동안에도 내용이 남아 있도록 마지막 프로젝트를 기억합니다.
  const [shown, setShown] = useState(project);
  if (project && project !== shown) setShown(project);

  const isOpen = project !== null;
  const slug = project?.slug;

  useModalDialog(dialogRef, isOpen, onClose);

  useEffect(() => {
    dialogRef.current?.scrollTo({ top: 0, behavior: 'instant' });
  }, [slug]);

  useEffect(() => {
    if (!copyState) return;
    const timer = window.setTimeout(() => setCopyState(null), 2400);
    return () => window.clearTimeout(timer);
  }, [copyState]);

  const position = shown ? projects.findIndex((item) => item.slug === shown.slug) : -1;
  const previous = projects[(position - 1 + projects.length) % projects.length];
  const next = projects[(position + 1) % projects.length];

  const handleKeyDown = (event: KeyboardEvent<HTMLDialogElement>) => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const target = event.key === 'ArrowLeft' ? previous : event.key === 'ArrowRight' ? next : undefined;
    if (!target) return;
    event.preventDefault();
    onSelect(target.slug);
  };

  const copyLink = async () => {
    const dialog = dialogRef.current;
    if (!shown || !dialog) return;
    const succeeded = await copyText(buildProjectLink(shown.slug), dialog);
    setCopyState({ slug: shown.slug, result: succeeded ? 'copied' : 'failed' });
  };

  const copyResult = copyState && copyState.slug === shown?.slug ? copyState.result : null;

  return (
    <dialog
      ref={dialogRef}
      className="detail surface--dialog"
      aria-labelledby="detail-title"
      data-lenis-prevent=""
      {...({ closedby: 'any' } as Record<string, string>)}
      onClose={onClose}
      onKeyDown={handleKeyDown}
    >
      {shown && (
        <>
          <div className="detail-top">
            <div className="detail-toolbar">
              <span className="detail-index">{shown.index}</span>
              <span className="detail-category">{shown.category}</span>
              <StatusMark status={shown.status} />
              <span className="detail-date">{shown.createdAt}</span>
              <button type="button" className="detail-close" onClick={onClose}>
                닫기
              </button>
            </div>
          </div>

          <div className="detail-body">
            <div className="detail-frame">
              <div className="detail-figure">
                <ProjectThumbnail key={shown.slug} project={shown} loading="eager" />
              </div>
            </div>
            <div className="detail-copy">
              <div aria-live="polite">
                <h1 id="detail-title" className="detail-title">
                  {shown.title}
                </h1>
                <p className="detail-summary">{shown.summary}</p>
              </div>
              <p className="detail-description">{shown.description}</p>
              {!shown.url && <p className="detail-local-note">로컬 아카이브 프로젝트 · 공개 배포 전</p>}
              <div className="detail-actions">
                {shown.url && (
                  <a
                    className="button button--solid"
                    href={shown.url}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <RollText>{shown.urlLabel ?? '사이트 방문하기 ↗'}</RollText>
                  </a>
                )}
                <button
                  type="button"
                  className={shown.url ? 'button' : 'button button--solid'}
                  onClick={() => void copyLink()}
                >
                  <span aria-live="polite">
                    {copyResult === 'copied'
                      ? '링크 복사됨'
                      : copyResult === 'failed'
                        ? '복사할 수 없음'
                        : '링크 복사'}
                  </span>
                </button>
              </div>
            </div>
          </div>

          <div className="detail-pager">
            {previous && (
              <button type="button" onClick={() => onSelect(previous.slug)}>
                <span>이전 프로젝트</span>
                <strong>{previous.title}</strong>
              </button>
            )}
            {next && (
              <button type="button" onClick={() => onSelect(next.slug)}>
                <span>다음 프로젝트</span>
                <strong>{next.title}</strong>
              </button>
            )}
          </div>
        </>
      )}
    </dialog>
  );
}
