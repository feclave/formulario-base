export const initialState = { //define como vazio todos os campos
    formData: {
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
        cor: "#000000",
        qualidade: "",
        opiniao: "",
        aceito: "",
        receberEmail: ""
    },
    errors: {},
};

export function fromReducer(state, action) {
    switch (action.type) { //switch permite testar vários casos sem a necessidade de muitos if/else encadeados
        case "UPDATE_FIELD": {
            const { name, value } = action.payload; //as constantes serão informadas no payload
            let error = "";

            //Validação de email
            if (name === "email") {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/; //valida se contém @ e . no lugar correto
                if (value && !emailRegex.test(value)) {
                    error = "Digite um formato de email válido.";
                }
            }

            //Validação de idade
            if (name === "idade") {
                const idade = Number(value); //converte o valor inserido para número
                if (isNaN(idade) || idade < 12 || idade > 80) { //checa se está nmo intervalo
                    error = "Idade deve ser um número entre 12 e 80.";
                }
            }

            //Validação de telefone
            if (name === "telefone") {
                const telRegex = /^[0-9]{11}$/; //aceita apenas 11 dígitos, sem espaços ou hífens
                if (value && !telRegex.test(value)) {
                    error = "Digite um número válido com 11 dígitos (DDD + número).";
                }
            }

            return {
                ...state,
                formData: { //atualiza o estado com a informação nova
                    ...state.formData,
                    [name]: value,
                },
                errors: { //envia a mensagem de erro
                    ...state.errors,
                    [name]: error,
                },
            };

            /*
            O estado inicial dos campos é uma string vazia, quando ocorre o evento de alterar algum campo o nome
            e o valor do campo é atualizado do estado prévio (vazio) para o novo estado (preenchido). 
            O spread "...state" é responsável por copiar todo o array e alterar apenas os valores que foram modificados,
            deixando os outros intactos.
            */
        }
        case "RESET_FORM":
            return initialState;

        default: //obrigatório para garantir que o reducer sempre retorne algo, mesmo quando a ação não é reconhecida.
            return state;
    }
}

/* 
A sintaxe geral do useReducer é:
const [state, dispatch] = useReducer(reducer, initialState);

Onde:
- state é o estado gerenciado;
- dispatch é a função que dispara a ação que irá alterar o estado;
- reducer é a função pura que decide como o estado irá mudar baseado em uma ação;
- initialState é o estado inicial, antes de qualquer ação.

O useReducer retorna um array fixo de dois elementos, por padrão uma ação (função) e um valor.
*/

/*
Uma "action" é um objeto (completo) JavaScript que descreve o que aconteceu e, opcionalmente,
que dados vêm juntos com isso. Aqui ele foi separado em "type" e "payload" pois o "switch" 
usa o type para decidir qual caminho seguir, já que ele é um valor ÚNICO.

Ex.

dispatch({ type: "UPDATE_FIELD", payload: { name: "email", value: "felipeclave@gmail.com" } })

"React, quero ATUALIZAR o campo EMAIL de VAZIO para FELIPECLAVE@GMAIL.COM"

- dispatch(action) envia a solicitação
- action.type é o nome da operação que vai ser executada
- action.payload carrega os novos dados para executar a ação (inserção do usuário)
- reducer(state, action) recebe o estado atual e a ação e retorna o novo estado

*/