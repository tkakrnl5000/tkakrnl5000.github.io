interface RollTextProps {
  children: string;
}

/**
 * 가까운 a, button에 커서나 초점이 닿으면 글자가 위로 한 바퀴 구릅니다.
 * 아래쪽 사본은 보조 기술에서 숨기며, 동작 줄이기 설정에서는 움직이지 않습니다.
 */
export function RollText({ children }: RollTextProps) {
  return (
    <span className="roll">
      <span className="roll-line">{children}</span>
      <span className="roll-line roll-line--next" aria-hidden="true">
        {children}
      </span>
    </span>
  );
}
