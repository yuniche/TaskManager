import { useReducer } from "react";

export const useToDoState = (initState) => {
    const [state, dispatch] = useReducer(appReducer, initState);

    
}