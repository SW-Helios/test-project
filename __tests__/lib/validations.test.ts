import { describe, it, expect } from 'vitest';
import {
  contactSchema,
  loginSchema,
  signupSchema,
  profileSchema,
  passwordChangeSchema,
} from '@/lib/validations';

/**
 * Zod 검증 스키마 테스트
 */

describe('contactSchema', () => {
  it('유효한 데이터를 통과해야 함', () => {
    const validData = {
      name: '홍길동',
      email: 'test@example.com',
      subject: '문의합니다',
      category: 'general' as const,
      message: '안녕하세요. 문의드립니다.',
    };

    const result = contactSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('이름이 2자 미만이면 실패해야 함', () => {
    const invalidData = {
      name: '홍',
      email: 'test@example.com',
      subject: '문의합니다',
      category: 'general' as const,
      message: '안녕하세요. 문의드립니다.',
    };

    const result = contactSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('잘못된 이메일 형식이면 실패해야 함', () => {
    const invalidData = {
      name: '홍길동',
      email: 'invalid-email',
      subject: '문의합니다',
      category: 'general' as const,
      message: '안녕하세요. 문의드립니다.',
    };

    const result = contactSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('잘못된 카테고리면 실패해야 함', () => {
    const invalidData = {
      name: '홍길동',
      email: 'test@example.com',
      subject: '문의합니다',
      category: 'invalid' as const,
      message: '안녕하세요. 문의드립니다.',
    };

    const result = contactSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});

describe('loginSchema', () => {
  it('유효한 데이터를 통과해야 함', () => {
    const validData = {
      email: 'test@example.com',
      password: 'password123',
    };

    const result = loginSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('비밀번호가 8자 미만이면 실패해야 함', () => {
    const invalidData = {
      email: 'test@example.com',
      password: '1234567',
    };

    const result = loginSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});

describe('signupSchema', () => {
  it('유효한 데이터를 통과해야 함', () => {
    const validData = {
      name: '홍길동',
      email: 'test@example.com',
      password: 'Password1!',
      confirmPassword: 'Password1!',
    };

    const result = signupSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('비밀번호에 대문자가 없으면 실패해야 함', () => {
    const invalidData = {
      name: '홍길동',
      email: 'test@example.com',
      password: 'password1!',
      confirmPassword: 'password1!',
    };

    const result = signupSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('비밀번호에 소문자가 없으면 실패해야 함', () => {
    const invalidData = {
      name: '홍길동',
      email: 'test@example.com',
      password: 'PASSWORD1!',
      confirmPassword: 'PASSWORD1!',
    };

    const result = signupSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('비밀번호에 숫자가 없으면 실패해야 함', () => {
    const invalidData = {
      name: '홍길동',
      email: 'test@example.com',
      password: 'Password!',
      confirmPassword: 'Password!',
    };

    const result = signupSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('비밀번호에 특수문자가 없으면 실패해야 함', () => {
    const invalidData = {
      name: '홍길동',
      email: 'test@example.com',
      password: 'Password1',
      confirmPassword: 'Password1',
    };

    const result = signupSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('비밀번호 확인이 일치하지 않으면 실패해야 함', () => {
    const invalidData = {
      name: '홍길동',
      email: 'test@example.com',
      password: 'Password1!',
      confirmPassword: 'Password2!',
    };

    const result = signupSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});

describe('profileSchema', () => {
  it('유효한 데이터를 통과해야 함', () => {
    const validData = {
      name: '홍길동',
      email: 'test@example.com',
      bio: '안녕하세요',
    };

    const result = profileSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('bio가 없어도 통과해야 함', () => {
    const validData = {
      name: '홍길동',
      email: 'test@example.com',
    };

    const result = profileSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('bio가 200자를 초과하면 실패해야 함', () => {
    const invalidData = {
      name: '홍길동',
      email: 'test@example.com',
      bio: 'a'.repeat(201),
    };

    const result = profileSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});

describe('passwordChangeSchema', () => {
  it('유효한 데이터를 통과해야 함', () => {
    const validData = {
      currentPassword: 'oldpassword',
      newPassword: 'NewPassword1!',
      confirmPassword: 'NewPassword1!',
    };

    const result = passwordChangeSchema.safeParse(validData);
    expect(result.success).toBe(true);
  });

  it('새 비밀번호가 정책을 만족하지 않으면 실패해야 함', () => {
    const invalidData = {
      currentPassword: 'oldpassword',
      newPassword: 'newpassword',
      confirmPassword: 'newpassword',
    };

    const result = passwordChangeSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });

  it('새 비밀번호 확인이 일치하지 않으면 실패해야 함', () => {
    const invalidData = {
      currentPassword: 'oldpassword',
      newPassword: 'NewPassword1!',
      confirmPassword: 'NewPassword2!',
    };

    const result = passwordChangeSchema.safeParse(invalidData);
    expect(result.success).toBe(false);
  });
});
