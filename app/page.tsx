import Timer from '@/components/Timer';

export default function Home() {
  return (
    <main className="min-h-screen bg-[#020617] text-slate-100 p-8 flex flex-col items-center justify-center">
      <h1 className="text-[28px] font-bold tracking-[0.3em] text-blue-500 uppercase mb-8">雙組競賽計時器</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        <Timer teamName="第一組" accentColor="blue" />
        <Timer teamName="第二組" accentColor="emerald" />
      </div>
    </main>
  );
}
