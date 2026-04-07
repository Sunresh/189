import { useSelector } from "react-redux";
import { store, setField } from "./store";
import { RootState } from "./store";
export const setGlobal = (key: string, value: any) => {
    store.dispatch(setField({ key, value }));
};

export const getGlobal = (key: string) => {
    return store.getState().appname.data[key];
};
export const useGlobal = (key: string) => useSelector((state: RootState) => state.appname.data[key]);