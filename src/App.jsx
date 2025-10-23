import { useState } from "react";
import Field from "./components/Field";
import Header from "./components/Header";
import Input from "./components/Input";
import Menu from "./components/Menus";
import Datalist from "./components/Datalist";
import Button from "./components/Button";

function App() {

  const [formData, setFormData] = useState({
    nome: "",
    idade: "",
    data: "",
    email: "",
    telefone: "",
    imagem: "",
    genero: "",
    estadoCivil: "",
    estados: "",
    cidade: "",
    redes: "",
    musica: "",
    cor: "",
    qualidade: "",
    opiniao: "",
    aceito: "",
    receberEmail: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  /* O estado inicial dos campos é uma string vazia, quando ocorre o evento de alterar algum campo o nome e o valor do campo é atualizado
  do estado prévio (vazio) para o novo estado (preenchido). O spread ...prev é responsável por copiar todo o array e alterar apenas os valores
  que foram modificados, deixando os outros intactos.*/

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
            onChange={handleChange}
          />
          <Input
            id="genero"
            name="genero"
            label="Feminino"
            type="radio"
            value={formData.genero}
            onChange={handleChange}
          />
          <Input
            id="genero"
            name="genero"
            label="Prefiro não informar"
            type="radio"
            value={formData.genero}
            onChange={handleChange}
          />
        </section>
        <Menu
          id="estadoCivil"
          name="estadoCivil"
          label="Estado Civil"
          value={formData.estadoCivil}
          onChange={handleChange}
          required
          options={[
            { label: "Solteiro(a)", value: "solteiro" },
            { label: "Casado(a)", value: "casado" },
            { label: "Divorciado(a)", value: "divorciado" },
            { label: "Viúvo(a)", value: "viuvo" },
            { label: "União estável", value: "uniao" },
          ]}
        />
        <Menu
          id="estados"
          name="estados"
          label="Estado"
          value={formData.estados}
          onChange={handleChange}
          required
          options={[
            { label: "Acre (AC)", value: "AC" },
            { label: "Alagoas (AL)", value: "AL" },
            { label: "Amapá (AP)", value: "AP" },
            { label: "Amazonas (AM)", value: "AM" },
            { label: "Bahia (BA)", value: "BA" },
            { label: "Ceará (CE)", value: "CE" },
            { label: "Distrito Federal (DF)", value: "DF" },
            { label: "Espírito Santo (ES)", value: "ES" },
            { label: "Goiás (GO)", value: "GO" },
            { label: "Maranhão (MA)", value: "MA" },
            { label: "Mato Grosso (MT)", value: "MT" },
            { label: "Mato Grosso do Sul (MS)", value: "MS" },
            { label: "Minas Gerais (MG)", value: "MG" },
            { label: "Pará (PA)", value: "PA" },
            { label: "Paraíba (PB)", value: "PB" },
            { label: "Paraná (PR)", value: "PR" },
            { label: "Pernambuco (PE)", value: "PE" },
            { label: "Piauí (PI)", value: "PI" },
            { label: "Rio de Janeiro (RJ)", value: "RJ" },
            { label: "Rio Grande do Norte (RN)", value: "RN" },
            { label: "Rio Grande do Sul (RS)", value: "RS" },
            { label: "Rondônia (RO)", value: "RO" },
            { label: "Roraima (RR)", value: "RR" },
            { label: "Santa Catarina (SC)", value: "SC" },
            { label: "São Paulo (SP)", value: "SP" },
            { label: "Sergipe (SE)", value: "SE" },
            { label: "Tocantins (TO)", value: "TO" },
          ]}
        />
        <Input
          id="cidade"
          name="cidade"
          label="Cidade"
          placeholder="Digite sua cidade de residência"
          value={formData.cidade}
          onChange={handleChange}
        />
      </Field>
      <Field title="Hábitos">
        <p>Redes Sociais</p>
        <section className="flex p-1">
          <Input
            id="redes"
            name="redes"
            label="Instagram"
            type="checkbox"
            value={formData.redes}
            onChange={handleChange}
          />
          <Input
            id="redes"
            name="redes"
            label="Facebook"
            type="checkbox"
            value={formData.genero}
            onChange={handleChange}
          />
          <Input
            id="redes"
            name="redes"
            label="LinkedIn"
            type="checkbox"
            value={formData.genero}
            onChange={handleChange}
          />
          <Input
            id="redes"
            name="redes"
            label="X"
            type="checkbox"
            value={formData.genero}
            onChange={handleChange}
          />
        </section>
        <Datalist
          id="musica"
          name="musica"
          label="Estilo musical"
          placeholder="Escolha ou digite seu estilo musical favorito"
          value={formData.musica}
          onChange={handleChange}
          options={[
            "Rock",
            "Pop",
            "MPB",
            "Samba",
            "Pagode",
            "Forró",
            "Eletrônica",
            "Funk",
            "Rap",
            "Clássica",
          ]}
        />
        <Input
          id="cor"
          name="cor"
          label="Cor favorita"
          type="color"
          value={formData.cor}
          onChange={handleChange}
        />
      </Field>
      <Field title="Opinião">
        <p>O que você acha da qualidade do nosso serviço?</p>
        <section className="flex p-1">
          <Input
            id="qualidade"
            name="qualidade"
            label="Ótima"
            type="radio"
            value={formData.qualidade}
            onChange={handleChange}
          />
          <Input
            id="qualidade"
            name="qualidade"
            label="Boa"
            type="radio"
            value={formData.qualidade}
            onChange={handleChange}
          />
          <Input
            id="qualidade"
            name="qualidade"
            label="Regular"
            type="radio"
            value={formData.qualidade}
            onChange={handleChange}
          />
          <Input
            id="qualidade"
            name="qualidade"
            label="Ruim"
            type="radio"
            value={formData.qualidade}
            onChange={handleChange}
          />
        </section>
        <Input
          id="opiniao"
          name="opiniao"
          label="Escreva sua opinião"
          type="comment"
          value={formData.opiniao}
          onChange={handleChange}
          placeholder="Digite aqui..."
          helperText="Sua opinião é muito importante para nós, por favor nos dê detalhes sobre sua experiência conosco."
        />
      </Field>
      <Field title="Confirmações">
        <Input
          id="aceito"
          name="aceito"
          label="Aceito participar da pequisa"
          type="checkbox"
          value={formData.aceito}
          onChange={handleChange}
          required
        />
        <Input
          id="receberEmail"
          name="receberEmail"
          label="Desejo receber o resultado por email"
          type="checkbox"
          value={formData.receberEmail}
          onChange={handleChange}
        />
      </Field>
      <section className="flex items-center justify-center m-4 p-6 gap-18">
        <Button
          text="Enviar"
          type="submit"
          ariaLabel="Enviar formulário"
          onClick={() => console.log("Formulário enviado!")}
          disabled={!formData.nome || !formData.email}
        />
        <Button
          text="Limpar"
          type="reset"
          ariaLabel="Limpar formulário"
          onClick={() => console.log("Formulário apagado!")}
        />
      </section>
    </>
  )
}

export default App
