import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-background to-muted/20">
      <div className="container mx-auto px-4 py-16">
        {/* 헤더 */}
        <header className="flex justify-between items-center mb-16">
          <h1 className="text-3xl font-bold">Next.js 15 Starter Kit</h1>
          <ThemeToggle />
        </header>

        {/* 메인 콘텐츠 */}
        <div className="max-w-4xl mx-auto space-y-8">
          <Card>
            <CardHeader>
              <CardTitle>환영합니다!</CardTitle>
              <CardDescription>
                Next.js 15, TypeScript, TailwindCSS v4, shadcn/ui로 구성된 모던 웹 애플리케이션 스타터킷입니다.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="demo-input" className="text-sm font-medium">
                  데모 입력
                </label>
                <Input
                  id="demo-input"
                  placeholder="여기에 입력하세요..."
                />
              </div>
              <div className="flex gap-2 flex-wrap">
                <Button>기본 버튼</Button>
                <Button variant="secondary">보조 버튼</Button>
                <Button variant="outline">아웃라인 버튼</Button>
                <Button variant="destructive">경고 버튼</Button>
              </div>
            </CardContent>
          </Card>

          {/* 기술 스택 소개 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card>
              <CardHeader>
                <CardTitle>Next.js 15</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  App Router, React 19, 서버 컴포넌트를 활용한 최신 프레임워크
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>TailwindCSS v4</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  설정 파일 없이 CSS imports로 사용하는 차세대 스타일링
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>shadcn/ui</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  접근성과 커스터마이징이 뛰어난 UI 컴포넌트 라이브러리
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>다크 모드</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  next-themes로 구현한 플래시 없는 부드러운 테마 전환
                </p>
              </CardContent>
            </Card>
          </div>

          {/* 시작하기 */}
          <Card className="bg-primary text-primary-foreground">
            <CardHeader>
              <CardTitle>시작하기</CardTitle>
              <CardDescription className="text-primary-foreground/80">
                이 스타터킷으로 빠르게 프로젝트를 시작하세요
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <code className="block bg-black/20 p-3 rounded text-sm">
                  npm run dev
                </code>
                <p className="text-sm text-primary-foreground/80">
                  개발 서버가 http://localhost:3000 에서 실행됩니다
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </main>
  );
}
