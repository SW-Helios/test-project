import { describe, it, expect } from 'vitest';
import { cn } from '@/lib/utils';

/**
 * cn 유틸리티 함수 테스트
 * tailwind-merge + clsx 조합 검증
 */

describe('cn 유틸리티', () => {
  it('단일 클래스명을 반환해야 함', () => {
    expect(cn('text-red-500')).toBe('text-red-500');
  });

  it('여러 클래스명을 병합해야 함', () => {
    expect(cn('text-red-500', 'bg-blue-500')).toBe('text-red-500 bg-blue-500');
  });

  it('충돌하는 Tailwind 클래스를 올바르게 병합해야 함', () => {
    // 나중에 오는 클래스가 우선
    expect(cn('text-red-500', 'text-blue-500')).toBe('text-blue-500');
    expect(cn('p-4', 'p-2')).toBe('p-2');
    expect(cn('mt-4', 'mt-8')).toBe('mt-8');
  });

  it('조건부 클래스를 처리해야 함', () => {
    expect(cn('base', false && 'hidden')).toBe('base');
    expect(cn('base', true && 'visible')).toBe('base visible');
  });

  it('undefined와 null을 무시해야 함', () => {
    expect(cn('base', undefined, null, 'end')).toBe('base end');
  });

  it('빈 문자열을 처리해야 함', () => {
    expect(cn('base', '', 'end')).toBe('base end');
  });

  it('객체 형태의 조건부 클래스를 처리해야 함', () => {
    expect(cn('base', { hidden: true, visible: false })).toBe('base hidden');
    expect(cn('base', { hidden: false, visible: true })).toBe('base visible');
  });

  it('배열 형태의 클래스를 처리해야 함', () => {
    expect(cn(['text-red-500', 'bg-blue-500'])).toBe('text-red-500 bg-blue-500');
  });

  it('복잡한 Tailwind 클래스 충돌을 해결해야 함', () => {
    // padding 충돌
    expect(cn('px-4 py-2', 'p-6')).toBe('p-6');

    // margin 충돌
    expect(cn('mx-auto', 'ml-4')).toBe('mx-auto ml-4');

    // flex 관련 충돌
    expect(cn('flex-row', 'flex-col')).toBe('flex-col');
  });

  it('인자가 없으면 빈 문자열을 반환해야 함', () => {
    expect(cn()).toBe('');
  });
});
