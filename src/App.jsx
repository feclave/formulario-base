import { useState } from "react";
import Field from "./components/Field";
import Header from "./components/Header";
import Input from "./components/Input";

function App() {

  const [formData, setFormData] = useState({
    nome: "",
    idade: "",
    data: "",
    email: "",
    telefone: "",
    imagem: "",
    genero: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  return (
    <>
      <Header />
      <Field title={"Dados Pessoais"}>
        <Input
          id="nome"
          name="nome"
          label="Nome completo"
          placeholder="Digite seu nome"
          value={formData.nome}
          onChange={handleChange}
          required
        />
        <Input
          id="idade"
          name="idade"
          label="Idade"
          pattern="[0-9]*"
          min={12}
          max={80}
          placeholder="Digite sua idade"
          helperText="Sua idade deve estar no intervalo entre 12 e 80 anos."
          inputMode="numeric"
          value={formData.idade}
          onChange={handleChange}
          required
        />
        <Input
          id="data"
          name="data"
          label="Data de nascimento"
          type="date"
          value={formData.data}
          onChange={handleChange}
        />
        <Input
          id="email"
          name="email"
          label="Email"
          type="email"
          value={formData.email}
          onChange={handleChange}
          required
        />
        <Input
          id="telefone"
          name="telefone"
          label="Telefone"
          type="tel"
          value={formData.telefone}
          onChange={handleChange}
          pattern={`[0-9]{11}`}
          placeholder={"Digite o DDD + seu número sem espaços ou hífen."}
          helperText="Preencha com 11 dígitos no formato: DDD + número sem espaços ou hífen."
          required
        />
        <Input
          id="image"
          name="image"
          label="Upload de foto"
          type="file"
          accept="image/*"
          value={formData.imagem}
          onChange={handleChange}
          helperText="Insira uma imagem no formato .jpeg ou .png"
        />
      </Field>
      <Field title={"Perfil"}>
        <p>Gênero:</p>
        <section className="flex p-1">
          <Input
            id="genero"
            name="genero"
            label="Masculino"
            type="radio"
            value={formData.genero}
          />
          <Input
            id="genero"
            name="genero"
            label="Feminino"
            type="radio"
            value={formData.genero}
          />
          <Input
            id="genero"
            name="genero"
            label="Prefiro não informar"
            type="radio"
            value={formData.genero}
          />
        </section>

      </Field>
    </>
  )
}

export default App
