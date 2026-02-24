import { ContentContainer } from "../components/layout/ContentContainer";
import { Header } from "../components/layout/Header";
import { NewLinkCard } from "../components/dashboard/NewLinkCard";
import { LinksState } from "../components/dashboard/LinksState";

export function Dashboard() {

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-600">
      <ContentContainer>
        <div className="col-span-10">
          <Header />
        </div>

        <div className="col-span-10 lg:col-span-4 pb-6 lg:pb-24">
          <NewLinkCard />
        </div>

        <div className="col-span-10 lg:col-span-6 pb-16 lg:pb-24">
          <LinksState />
        </div>
      </ContentContainer>
    </div>
  );
}
