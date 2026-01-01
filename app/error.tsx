'use client';

import { useEffect } from 'react';
import { AlertCircle, RefreshCw } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Alert,
  AlertDescription,
  AlertTitle,
} from '@/components/ui/alert';

/**
 * 에러 바운더리 컴포넌트
 * 라우트 세그먼트 내에서 발생하는 에러를 처리
 */

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // TODO: 프로덕션에서는 에러 로깅 서비스로 전송
    console.error('Error:', error);
  }, [error]);

  return (
    <div className="flex min-h-[400px] flex-col items-center justify-center p-4">
      <Alert variant="destructive" className="max-w-md">
        <AlertCircle className="h-4 w-4" />
        <AlertTitle>문제가 발생했습니다</AlertTitle>
        <AlertDescription className="mt-2">
          페이지를 불러오는 중 오류가 발생했습니다.
          <br />
          잠시 후 다시 시도해주세요.
        </AlertDescription>
      </Alert>

      <div className="mt-6 flex gap-4">
        <Button onClick={reset} variant="default">
          <RefreshCw className="mr-2 h-4 w-4" />
          다시 시도
        </Button>
        <Button onClick={() => window.location.href = '/'} variant="outline">
          홈으로 이동
        </Button>
      </div>

      {process.env.NODE_ENV === 'development' && error.message && (
        <div className="mt-6 max-w-md rounded-lg bg-muted p-4">
          <p className="text-xs font-medium text-muted-foreground">
            개발 모드 에러 정보:
          </p>
          <pre className="mt-2 overflow-auto text-xs text-destructive">
            {error.message}
          </pre>
        </div>
      )}
    </div>
  );
}
