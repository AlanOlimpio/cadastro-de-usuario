import { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import "./App.css";

const schema = z
  .object({
    nome: z.string().min(3, "Nome muito curto"),
    email: z.string().email("E-mail inválido"),
    telefone: z
      .string()
      .refine(
        (val) =>
          /^\(\d{2}\)\s\d{5}-\d{4}$/.test(val) ||
          /^\(\d{2}\)\s\d{4}-\d{4}$/.test(val),
        {
          message: "Telefone inválido",
        }
      ),
    senha: z.string().min(8, "Senha muito curta"),
    confirmarSenha: z.string(),
  })
  .refine((data) => data.senha === data.confirmarSenha, {
    message: "As senhas não coincidem",
    path: ["confirmarSenha"],
  });

function App() {
  const [mensagem, setMensagem] = useState("");
  const [telefone, setTelefone] = useState("");
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
    control,
  } = useForm({
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  const handleTelefoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let val = e.target.value.replace(/\D/g, "");
    if (val.length <= 10) {
      val = val.replace(/^(\d{2})(\d)/g, "($1) $2");
      val = val.replace(/(\d{4})(\d)/, "$1-$2");
    } else {
      val = val.replace(/^(\d{2})(\d)/g, "($1) $2");
      val = val.replace(/(\d{5})(\d)/, "$1-$2");
    }
    setTelefone(val);
  };

  const onSubmit = (data: any) => {
    console.log(data);
    setMensagem(`Usuário ${data.nome} cadastrado com sucesso!`);
    reset();
  };

  return (
    <>
      <h2>Cadastro de Usuário</h2>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div>
          <label>Nome</label>
          <input {...register("nome")} />
          {errors.nome && <p style={{ color: "red" }}>{errors.nome.message}</p>}
        </div>

        <div>
          <label>E-mail</label>
          <input type="email" {...register("email")} />
          {errors.email && (
            <p style={{ color: "red" }}>{errors.email.message}</p>
          )}
        </div>

        <div>
          <label>Telefone</label>
          <Controller
            name="telefone"
            control={control}
            rules={{ required: "Telefone obrigatório" }}
            render={({ field }) => (
              <input
                {...field}
                onChange={(e) => {
                  handleTelefoneChange(e);
                  field.onChange(e);
                }}
                value={telefone}
              />
            )}
          />
          {errors.telefone && (
            <p style={{ color: "red" }}>{errors.telefone.message}</p>
          )}
        </div>

        <div>
          <label>Senha</label>
          <input type="password" {...register("senha")} />
          {errors.senha && (
            <p style={{ color: "red" }}>{errors.senha.message}</p>
          )}
        </div>

        <div>
          <label>Confirmar Senha</label>
          <input type="password" {...register("confirmarSenha")} />
          {errors.confirmarSenha && (
            <p style={{ color: "red" }}>{errors.confirmarSenha.message}</p>
          )}
        </div>

        <button type="submit" style={{ marginTop: 10 }}>
          Cadastrar
        </button>
      </form>

      {mensagem && <p style={{ color: "green", marginTop: 15 }}>{mensagem}</p>}
    </>
  );
}

export default App;
