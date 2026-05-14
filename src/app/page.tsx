export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm lg:flex">
        <h1 className="text-4xl font-bold text-center w-full">
          가장 단순한 Next.js 프로젝트입니다!
        </h1>
      </div>
      <div className="mt-8">
        <p className="text-xl text-gray-600">
          TypeScript, App Router, Tailwind CSS가 적용되었습니다.
        </p>
      </div>
    </main>
  );
}
