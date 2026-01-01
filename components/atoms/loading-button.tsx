'use client';

import * as React from 'react';
import { Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

/**
 * 로딩 상태를 지원하는 버튼 컴포넌트
 * 폼 제출 등 비동기 작업에 사용
 */

interface LoadingButtonProps extends React.ComponentProps<typeof Button> {
  /** 로딩 상태 */
  isLoading?: boolean;
  /** 로딩 중 표시할 텍스트 (미지정 시 children 유지) */
  loadingText?: string;
}

export function LoadingButton({
  isLoading = false,
  loadingText,
  children,
  disabled,
  className,
  ...props
}: LoadingButtonProps) {
  return (
    <Button
      disabled={isLoading || disabled}
      className={cn(className)}
      {...props}
    >
      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {isLoading && loadingText ? loadingText : children}
    </Button>
  );
}
