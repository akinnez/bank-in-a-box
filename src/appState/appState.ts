import { action, signal } from "nabd";
import { appModalState } from "./type";

export const appState = signal<appModalState>({});

export const openModal = action((modal: appModalState["activeModal"]) => {
  appState.update((e: appModalState) => {
    return { ...e, activeModal: modal };
  });
});

export const closeModal = action(() => {
  appState.update((e: appModalState) => {
    return { ...e, activeModal: undefined };
  });
});