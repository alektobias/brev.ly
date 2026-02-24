import { IconButton } from "../ui/icon-button";
import { Copy, Trash } from "@phosphor-icons/react";
import { useLinkStore } from "../../store/linkStore";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "../ui/alert-dialog";
import { toast } from "sonner";

interface LinkItemProps {
  link: {
    id: number | string;
    shortUrl: string;
    originalUrl: string;
    clicks: number;
  };
  isLast?: boolean;
}

export function LinkItem({ link, isLast }: LinkItemProps) {
  const deleteLink = useLinkStore((state) => state.deleteLink);

  return (
    <div
      className={`flex flex-col lg:flex-row justify-between items-start lg:items-center py-4.5 gap-4 lg:gap-0 ${!isLast ? "border-b border-gray-200" : ""
        }`}
    >
      <div className="flex flex-col space-y-1 min-w-0 w-full lg:w-auto">
        <a
          href={`//${link.shortUrl}`}
          target="_blank"
          rel="noopener noreferrer"
          className="text-blue-base font-semibold hover:underline text-md truncate block"
        >
          {`brev.ly/${link.shortUrl.split('/').pop()}`}
        </a>
        <span className="text-gray-500 text-sm truncate block">
          {link.originalUrl}
        </span>
      </div>

      <div className="flex items-center gap-5 w-full lg:w-auto justify-between lg:justify-end">
        <span className="text-gray-500 text-sm whitespace-nowrap">
          {link.clicks} acessos
        </span>
        <div className="flex items-center gap-1">
          <IconButton onClick={() => {
            navigator.clipboard.writeText(link.shortUrl);
            toast.success("Link copiado para a área de transferência!");
          }}>
            <Copy size={16} />
          </IconButton>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <IconButton>
                <Trash size={16} />
              </IconButton>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Tem certeza absoluta?</AlertDialogTitle>
                <AlertDialogDescription>
                  Essa ação não pode ser desfeita. Isso excluirá permanentemente o link encurtado e removerá os dados de acessos de nossos servidores.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancelar</AlertDialogCancel>
                <AlertDialogAction onClick={async () => {
                  try {
                    await deleteLink(link.id, link.shortUrl);
                    toast.success("Link excluído com sucesso!");
                  } catch (error) {
                    toast.error("Ocorreu um erro ao excluir o link.");
                  }
                }}>
                  Continuar
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </div>
      </div>
    </div>
  );
}
