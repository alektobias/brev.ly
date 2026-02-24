import { ContentContainer } from "../components/layout/ContentContainer";

export function NotFound() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-10 font-sans">
      <ContentContainer>
        <div className="col-start-2 lg:col-start-3 col-span-8 lg:col-span-6 bg-white rounded-xl shadow-sm p-12 lg:p-16 flex flex-col items-center text-center space-y-6">
          <img src="/404.svg" alt="404" className="w-full max-w-[280px] mb-2" />
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-600">
            Link não encontrado
          </h1>
          <p className="text-gray-500 text-sm lg:text-base leading-relaxed">
            O link que você está tentando acessar não existe, foi removido ou é <br className="hidden lg:block" />
            uma URL inválida. Saiba mais em <a href="https://brev.ly" className="text-blue-base font-semibold hover:underline">brev.ly</a>.
          </p>
        </div>
      </ContentContainer>
    </div>
  );
}
