import { useEffect } from "react";
import { Button } from "../ui/button";
import { DownloadSimple, Link } from "@phosphor-icons/react";
import { LinkItem } from "./LinkItem";

import { useLinkStore } from "../../store/linkStore";

export function LinksState() {
  const links = useLinkStore((state) => state.links);
  const fetchLinks = useLinkStore((state) => state.fetchLinks);
  const hasLinks = links.length > 0;

  useEffect(() => {
    fetchLinks();
  }, [fetchLinks]);

  const handleDownloadCSV = () => {
    if (!hasLinks) return;

    const headers = ["ID", "Link Original", "Link Encurtado", "Acessos"];
    const csvContent = [
      headers.join(","),
      ...links.map((link) =>
        [link.id, link.originalUrl, link.shortUrl, link.clicks].join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const linkElement = document.createElement("a");
    linkElement.href = url;
    linkElement.setAttribute("download", "meus_links.csv");
    document.body.appendChild(linkElement);
    linkElement.click();
    document.body.removeChild(linkElement);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 md:p-8 flex flex-col space-y-6">
      <div className="flex flex-row justify-between items-center gap-4">
        <h2 className="text-lg font-bold text-gray-600">
          Meus links
        </h2>
        <Button variant="secondary" disabled={!hasLinks} onClick={handleDownloadCSV}>
          <DownloadSimple size={20} className="text-gray-600" />
          Baixar CSV
        </Button>
      </div>

      {hasLinks ? (
        <div className="flex flex-col border-t border-gray-200">
          {links.map((link, index) => (
            <LinkItem
              key={link.id}
              link={link}
              isLast={index === links.length - 1}
            />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center justify-center text-center space-y-3 pt-8 pb-6 h-fit border-t border-gray-200">
          <div className="text-gray-400">
            <Link size={32} weight="regular" />
          </div>
          <p className="text-gray-400  tracking-wide uppercase text-xs lg:text-sm">
            Ainda não existem links cadastrados
          </p>
        </div>
      )}
    </div>
  );
}
