import { createContext, useContext, useReducer } from "react";
import { fromReducer, initialState } from "../reducers/formReducer";

const FormContext = createContext(); //cria o contexto

export function FormProvider ({ children }) { //componente provider
    const [state, dispatch] = useReducer(fromReducer, initialState); //função que altera o estado(estado)

    return(
        <FormContext.Provider value={{ state, dispatch }}>
            {children}
        </FormContext.Provider>
    );
}

export function useForm() { //hook personalizado para usar o contexto
    const context = useContext(FormContext);
    if(!context) { //evita que o hook seja usado fora de um provider, o que quebraria o código
        throw new Error("useForm deve ser usado dentro de um FormProvider");
    }

    return context;
}

/*
createContext() cria uma "caixa global de dados" ou seja, um objeto que o React usa para armazenar
e compartilhar dados globalmente, sem precisar passar eles pro props (prop drilling). Qualquer componente
pode acessá-o desde que esteja "conectado" a um provider.

FormProvider cria o elemento que irá distribuir a lógica para todos seus filhos.
FormContext.Provider funciona como uma "tomada de energia", fornecendo o valor (value) para todos
os componentes dentro dele. Neste caso o valor é o resultado da execução do useReducer.
{ state, dispatch } -> padrão quando usamos reducer

useForm é um hook personalizado que evita a necessidade de importar o useContext(FormContext) em cada componente.
Quando o contexto estiver dentro de um provider o retorno dele é { state, dispatch }, logo "if(!context)"
significa -> se context for qualquer coisa menos { state, dispatch } então... ERRO

*/