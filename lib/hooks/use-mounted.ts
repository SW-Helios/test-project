'use client';

import { useSyncExternalStore } from 'react';

/**
 * 컴포넌트 마운트 상태를 반환하는 훅
 * 하이드레이션 불일치 방지 및 클라이언트 전용 렌더링에 사용
 * useSyncExternalStore를 사용하여 ESLint 규칙 준수
 */

const emptySubscribe = () => () => {};

export function useMounted(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true, // 클라이언트에서는 항상 true
    () => false // 서버에서는 항상 false
  );
}
