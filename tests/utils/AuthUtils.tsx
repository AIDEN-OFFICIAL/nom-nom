import { render } from "@testing-library/react";
import { AuthModalProvider } from "@/contexts/AuthModalContext";

export function renderWithProviders(ui: React.ReactElement) {
  return render(<AuthModalProvider>{ui}</AuthModalProvider>);
}
