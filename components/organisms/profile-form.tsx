'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormInput } from '@/components/molecules/form-input';
import { FormTextarea } from '@/components/molecules/form-textarea';
import { profileSchema, ProfileFormData } from '@/lib/validations';
import { toast } from '@/lib/toast';

/**
 * 프로필 설정 폼 컴포넌트
 * react-hook-form + zod + sonner 통합
 */

interface ProfileFormProps {
  defaultValues?: Partial<ProfileFormData>;
}

export function ProfileForm({ defaultValues }: ProfileFormProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      name: defaultValues?.name ?? '사용자',
      email: defaultValues?.email ?? 'user@example.com',
      bio: defaultValues?.bio ?? '',
    },
  });

  const onSubmit = async (data: ProfileFormData) => {
    setIsSubmitting(true);

    try {
      // Mock API 호출
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log('Profile data:', data);

      toast.success('프로필 저장 완료', '프로필이 성공적으로 업데이트되었습니다.');
    } catch {
      // TODO: 프로덕션에서는 에러 로깅 서비스로 전송
      toast.error('저장 실패', '프로필 저장 중 오류가 발생했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>프로필</CardTitle>
        <CardDescription>
          프로필 정보를 업데이트하세요
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormInput
              control={form.control}
              name="name"
              label="이름"
              placeholder="홍길동"
            />

            <FormInput
              control={form.control}
              name="email"
              label="이메일"
              type="email"
              placeholder="user@example.com"
            />

            <FormTextarea
              control={form.control}
              name="bio"
              label="소개"
              placeholder="자기소개를 입력하세요"
              rows={3}
            />

            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              {isSubmitting ? '저장 중...' : '프로필 저장'}
            </Button>
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
