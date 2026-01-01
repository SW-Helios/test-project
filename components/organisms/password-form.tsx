'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormInput } from '@/components/molecules/form-input';
import { passwordChangeSchema, PasswordChangeFormData } from '@/lib/validations';
import { toast } from '@/lib/toast';

/**
 * 비밀번호 변경 폼 컴포넌트
 * react-hook-form + zod + sonner 통합
 */

export function PasswordForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<PasswordChangeFormData>({
    resolver: zodResolver(passwordChangeSchema),
    defaultValues: {
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  });

  const onSubmit = async (data: PasswordChangeFormData) => {
    setIsSubmitting(true);

    try {
      // Mock API 호출
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log('Password change data:', data);

      toast.success('비밀번호 변경 완료', '비밀번호가 성공적으로 변경되었습니다.');
      form.reset();
    } catch {
      // TODO: 프로덕션에서는 에러 로깅 서비스로 전송
      toast.error('변경 실패', '비밀번호 변경 중 오류가 발생했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>보안</CardTitle>
        <CardDescription>
          비밀번호 및 보안 설정을 관리하세요
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormInput
              control={form.control}
              name="currentPassword"
              label="현재 비밀번호"
              type="password"
              placeholder="현재 비밀번호 입력"
            />

            <FormInput
              control={form.control}
              name="newPassword"
              label="새 비밀번호"
              type="password"
              placeholder="새 비밀번호 입력"
            />

            <FormInput
              control={form.control}
              name="confirmPassword"
              label="비밀번호 확인"
              type="password"
              placeholder="새 비밀번호 다시 입력"
            />

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isSubmitting ? '변경 중...' : '비밀번호 변경'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
