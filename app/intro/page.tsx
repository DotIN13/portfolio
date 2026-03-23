import Link from "next/link";

export const metadata = {
  title: "Introduction - Peter",
  description: "Curriculum Vitae and Personal Statement",
};

export default function IntroPage() {
  return (
    <div className="max-w-3xl mx-auto py-8 flex flex-col gap-12">
      <section className="space-y-6">
        <h1 className="academic-title text-4xl">Introduction</h1>
        <p className="text-lg text-zinc-600 leading-relaxed">
          Below you can find my Curriculum Vitae and Personal Statement, which detail my academic background, research interests, and future goals.
        </p>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <a
          href="/docs/cv_general_peter_v3.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="group block p-6 bg-white border border-zinc-200 rounded-xl hover:border-zinc-300 hover:shadow-sm transition-all"
        >
          <div className="flex flex-col gap-2">
            <h2 className="academic-title text-xl group-hover:text-zinc-600 transition-colors">Curriculum Vitae</h2>
            <p className="text-sm text-zinc-500">View or download my general CV containing education, publications, and experience.</p>
            <span className="text-sm font-medium text-zinc-900 mt-2 inline-flex items-center">
              Open PDF &rarr;
            </span>
          </div>
        </a>

        {/* <a 
          href="/docs/ps__Princeton_.pdf" 
          target="_blank" 
          rel="noopener noreferrer"
          className="group block p-6 bg-white border border-zinc-200 rounded-xl hover:border-zinc-300 hover:shadow-sm transition-all"
        >
          <div className="flex flex-col gap-2">
            <h2 className="academic-title text-xl group-hover:text-zinc-600 transition-colors">Personal Statement</h2>
            <p className="text-sm text-zinc-500">Read my personal statement prepared for Princeton, outlining my research vision.</p>
            <span className="text-sm font-medium text-zinc-900 mt-2 inline-flex items-center">
              Open PDF &rarr;
            </span>
          </div>
        </a> */}
      </div>

      {/* Optionally embed one of the PDFs directly on the page */}
      <section className="mt-8 border border-zinc-200 rounded-xl overflow-hidden bg-white shadow-sm">
        <div className="bg-zinc-50 border-b border-zinc-200 px-4 py-3 flex justify-between items-center">
          <h3 className="font-semibold text-zinc-700 text-sm">Curriculum Vitae</h3>
        </div>
        <div className="w-full h-[600px]">
          <iframe
            src="/docs/cv_general_peter_v3.pdf"
            className="w-full h-full"
            title="Curriculum Vitae Preview"
          ></iframe>
        </div>
      </section>
    </div>
  );
}
