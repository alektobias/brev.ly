import { useEffect } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { useLinkStore } from "../../store/linkStore";
import { toast } from "sonner";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

const getFrontendUrl = () => typeof window !== 'undefined' ? window.location.host : 'brev.ly';

const generateShortCode = () => {
  return Math.random().toString(36).substring(2, 9);
};

const formSchema = z.object({
  originalUrl: z.url("Insira uma URL válida incluindo https:// ou http://"),
  code: z
    .string()
    .min(1, "Preencha o código do link encurtado")
    .refine(
      (val) => {
        const fullUrl = `${getFrontendUrl()}/${val}`;
        const links = useLinkStore.getState().links;
        return !links.some((link) => link.shortUrl === fullUrl);
      },
      "Esse link encurtado já existe!"
    ),
});

type FormValues = z.infer<typeof formSchema>;

export function NewLinkCard() {
  const addLink = useLinkStore((state) => state.addLink);

  const {
    register,
    handleSubmit,
    setValue,
    reset,
    formState: { errors, isValid },
  } = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    mode: "onChange",
    defaultValues: {
      originalUrl: "",
      code: "",
    },
  });

  useEffect(() => {
    setValue("code", generateShortCode());
  }, [setValue]);

  const onSubmit = async (data: FormValues) => {
    try {
      await addLink({
        originalUrl: data.originalUrl,
        shortUrl: `${getFrontendUrl()}/${data.code}`
      });
      toast.success("Link criado com sucesso!");
      reset();
      setValue("code", generateShortCode());
    } catch (error: any) {
      if (error.message === "Code already exists") {
        toast.error("Esse link encurtado já está em uso na base de dados!");
      } else {
        toast.error("Ocorreu um erro ao criar o link");
      }
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 lg:p-8 flex flex-col space-y-5 lg:space-y-6">
      <h2 className="text-lg font-bold text-gray-600">
        Novo link
      </h2>

      <form className="flex flex-col space-y-4" onSubmit={handleSubmit(onSubmit)}>
        <Input
          label="LINK ORIGINAL"
          placeholder="www.exemplo.com.br"
          error={errors.originalUrl?.message}
          {...register("originalUrl")}
        />

        <Input
          label="LINK ENCURTADO"
          placeholder="exemplo"
          prefix={`brev.ly/`}
          error={errors.code?.message}
          {...register("code")}
        />

        <Button variant="primary" type="submit" size="lg" disabled={!isValid}>
          Salvar link
        </Button>
      </form>
    </div>
  );
}
