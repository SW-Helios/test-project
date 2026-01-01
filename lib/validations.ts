import { z } from 'zod';

/**
 * Zod 검증 스키마 모음
 */

// Contact 폼 스키마
export const contactSchema = z.object({
  name: z
    .string()
    .min(2, '이름은 최소 2자 이상이어야 합니다')
    .max(50, '이름은 최대 50자까지 가능합니다'),
  email: z.string().email('올바른 이메일 주소를 입력하세요'),
  subject: z
    .string()
    .min(5, '제목은 최소 5자 이상이어야 합니다')
    .max(100, '제목은 최대 100자까지 가능합니다'),
  category: z.enum(['general', 'support', 'feedback'], {
    message: '카테고리를 선택하세요',
  }),
  message: z
    .string()
    .min(10, '메시지는 최소 10자 이상이어야 합니다')
    .max(1000, '메시지는 최대 1000자까지 가능합니다'),
});

export type ContactFormData = z.infer<typeof contactSchema>;

// Login 폼 스키마
export const loginSchema = z.object({
  email: z.string().email('올바른 이메일 주소를 입력하세요'),
  password: z
    .string()
    .min(8, '비밀번호는 최소 8자 이상이어야 합니다')
    .max(100, '비밀번호는 최대 100자까지 가능합니다'),
});

export type LoginFormData = z.infer<typeof loginSchema>;

// Signup 폼 스키마
export const signupSchema = z
  .object({
    name: z
      .string()
      .min(2, '이름은 최소 2자 이상이어야 합니다')
      .max(50, '이름은 최대 50자까지 가능합니다'),
    email: z.string().email('올바른 이메일 주소를 입력하세요'),
    password: z
      .string()
      .min(8, '비밀번호는 최소 8자 이상이어야 합니다')
      .max(100, '비밀번호는 최대 100자까지 가능합니다')
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])/,
        '비밀번호는 대문자, 소문자, 숫자, 특수문자를 각각 최소 1개 이상 포함해야 합니다'
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: '비밀번호가 일치하지 않습니다',
    path: ['confirmPassword'],
  });

export type SignupFormData = z.infer<typeof signupSchema>;

// Profile 폼 스키마
export const profileSchema = z.object({
  name: z
    .string()
    .min(2, '이름은 최소 2자 이상이어야 합니다')
    .max(50, '이름은 최대 50자까지 가능합니다'),
  email: z.string().email('올바른 이메일 주소를 입력하세요'),
  bio: z
    .string()
    .max(200, '소개는 최대 200자까지 가능합니다')
    .optional(),
});

export type ProfileFormData = z.infer<typeof profileSchema>;

// Password Change 폼 스키마
export const passwordChangeSchema = z
  .object({
    currentPassword: z
      .string()
      .min(1, '현재 비밀번호를 입력하세요'),
    newPassword: z
      .string()
      .min(8, '비밀번호는 최소 8자 이상이어야 합니다')
      .max(100, '비밀번호는 최대 100자까지 가능합니다')
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?])/,
        '비밀번호는 대문자, 소문자, 숫자, 특수문자를 각각 최소 1개 이상 포함해야 합니다'
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.newPassword === data.confirmPassword, {
    message: '비밀번호가 일치하지 않습니다',
    path: ['confirmPassword'],
  });

export type PasswordChangeFormData = z.infer<typeof passwordChangeSchema>;
