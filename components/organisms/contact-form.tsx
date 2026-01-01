'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Loader2 } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Form } from '@/components/ui/form';
import { FormInput } from '@/components/molecules/form-input';
import { FormSelect } from '@/components/molecules/form-select';
import { FormTextarea } from '@/components/molecules/form-textarea';
import { contactSchema, ContactFormData } from '@/lib/validations';
import { toast } from '@/lib/toast';

/**
 * Contact 폼 컴포넌트
 * react-hook-form + zod + sonner 통합 예제
 */

const categoryOptions = [
  { label: '일반 문의', value: 'general' },
  { label: '기술 지원', value: 'support' },
  { label: '피드백', value: 'feedback' },
];

export function ContactForm() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      subject: '',
      category: undefined,
      message: '',
    },
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);

    try {
      // 실제로는 여기서 API 호출
      await new Promise((resolve) => setTimeout(resolve, 1500));

      console.log('Form data:', data);

      toast.success('전송 완료', '메시지가 성공적으로 전송되었습니다.');
      form.reset();
    } catch {
      // TODO: 프로덕션에서는 에러 로깅 서비스로 전송
      toast.error('전송 실패', '메시지 전송 중 오류가 발생했습니다.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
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
            placeholder="example@email.com"
          />
        </div>

        <FormInput
          control={form.control}
          name="subject"
          label="제목"
          placeholder="문의 제목을 입력하세요"
        />

        <FormSelect
          control={form.control}
          name="category"
          label="카테고리"
          placeholder="카테고리를 선택하세요"
          options={categoryOptions}
        />

        <FormTextarea
          control={form.control}
          name="message"
          label="메시지"
          placeholder="문의 내용을 자세히 입력해주세요"
          rows={6}
        />

        <Button type="submit" disabled={isSubmitting} className="w-full">
          {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
          {isSubmitting ? '전송 중...' : '메시지 전송'}
        </Button>
      </form>
    </Form>
  );
}
