import { useReducer } from "react";

export const useTaskManagerState = (initState) => {
    const [state, dispatch] = useReducer(appReducer, initState);

    
}
