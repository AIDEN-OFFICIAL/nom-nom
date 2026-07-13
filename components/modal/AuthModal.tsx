"use client";

import Modal from "./Modal";
import LoginView from "../auth/LoginView";
import SignupView from "../auth/SignupView";
import { useAuthModal } from "@/contexts/AuthModalContext";

export default function AuthModal() {
  const { isOpen, close, view } = useAuthModal();

  return (
    <Modal isOpen={isOpen} onClose={close}>
      {view === "login" ? <LoginView isModal/> : <SignupView isModal/>}
    </Modal>
  );
}