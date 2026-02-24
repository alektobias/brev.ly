import { useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ContentContainer } from "../components/layout/ContentContainer";

const API_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:3333";

export function Redirect() {
  const { code } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    if (code) {
      const verifyAndRedirect = async () => {
        try {
          // Test the backend specifically to see if the item exists
          const response = await fetch(`${API_URL}/api/links`);
          if (!response.ok) throw new Error("Failed to fetch links");

          const dbLinks = await response.json();
          const exists = dbLinks.some((l: any) => l.code === code);

          if (exists) {
            window.location.href = `${API_URL}/${code}`;
          } else {
            navigate("/not-found", { replace: true });
          }
        } catch (error) {
          navigate("/not-found", { replace: true });
        }
      };

      verifyAndRedirect();
    }
  }, [code, navigate]);

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-10 font-sans">
      <ContentContainer>
        <div className="col-start-2 lg:col-start-3 col-span-8 lg:col-span-6 bg-white rounded-xl shadow-sm p-12 lg:p-16 flex flex-col items-center text-center space-y-6 lg:space-y-8">
          <img src="/Logo_Icon.svg" alt="Logo" className="w-16 h-16 lg:w-20 lg:h-20 mb-2" />
          <h1 className="text-2xl lg:text-3xl font-bold text-gray-600">
            Redirecionando...
          </h1>
          <p className="text-gray-500 text-sm lg:text-base leading-relaxed">
            O link será aberto automaticamente em alguns instantes. <br className="hidden lg:block" />
            Não foi redirecionado? <a href="#" className="text-blue-base font-semibold hover:underline">Acesse aqui</a>
          </p>
        </div>
      </ContentContainer>
    </div>
  );
}
